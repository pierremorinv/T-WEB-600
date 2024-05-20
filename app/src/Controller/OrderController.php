<?php
 
namespace App\Controller;
 
use App\Entity\User;
use App\Entity\Order;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Stripe\StripeClient;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Serializer\SerializerInterface;
class OrderController extends AbstractController
{
    private $serializer;
    private $tokenStorageInterface;
    private $entityManager;
    public function __construct(TokenStorageInterface $tokenStorageInterface, EntityManagerInterface $entityManager, SerializerInterface $serializerInterface)
    {
        $this->tokenStorageInterface = $tokenStorageInterface;
        $this->entityManager = $entityManager;
        $this->serializer = $serializerInterface;
        
    }
 
    #[Route('api/order/payment', name: 'api/order/payment', methods: ['POST'])]
    public function makePayment(Request $request)
    {
        $stripeSecretKey = 'sk_test_51PGGBMAMt1ToZ0CtS2kj1pOfbRqBe3pIBwDakdvuS0kvcmjMMgSPYhFFzqU1TGvquG9KjWlH57HXhME9W2RiLy6l00VJZ4lkG7';
 
        $stripe = new StripeClient($stripeSecretKey);
 
        $YOUR_DOMAIN = 'http://localhost:3000';
 
        // Récupérer le panier de l'utilisateur
        $token = $this->tokenStorageInterface->getToken();
        $user = $token->getUser();
        if (!$user instanceof User) {
            return new JsonResponse(['error' => 'User not found'], Response::HTTP_NOT_FOUND);
        } else {
            $user = $this->entityManager->getRepository(User::class)->find($user->getId());
        }
 
        $cart = $user->getCart();
 
        // Créer une ligne d'article pour chaque produit dans le panier
        $line_items = [];
        $totalAmount = 0;
        foreach ($cart->getProducts() as $product) {
            $line_items[] = [
                'price_data' => [
                    'currency' => 'usd',
                    'product_data' => [
                        'name' => $product->getName(),
                    ],
                    'unit_amount' => $product->getPrice() * 100, // Stripe attend le prix en centimes
                ],
                'quantity' => 1, // Remplacez ceci par la quantité réelle du produit dans le panier
            ];
            $totalAmount += $product->getPrice() * 100;
        }
       
 
        try {
            $checkout_session = $stripe->checkout->sessions->create([
                'payment_method_types' => ['card'],
                'line_items' => $line_items,
                'mode' => 'payment',
                'success_url' => $YOUR_DOMAIN . '/success?session_id={CHECKOUT_SESSION_ID}',
                'cancel_url' => $YOUR_DOMAIN . '/cancel',
            ]);
        
            if (!$checkout_session->id) {
                throw new \Exception('Failed to create checkout session');
            }
        
            
            return new JsonResponse(['session'=> $checkout_session -> url ], Response::HTTP_OK);
        } catch (\Exception $e) {
            return new JsonResponse(['error' => 'Failed to create payment intent: ' . $e->getMessage()], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    #[Route('api/cart/validate', name: 'api/cart/validate', methods: ['POST'])]
    public function validateCart(Request $request)
    {
        $token = $this->tokenStorageInterface->getToken();
        $user = $token->getUser();
        if (!$user instanceof User) {
            return new JsonResponse(['error' => 'User not found'], Response::HTTP_NOT_FOUND);
        } else {
            $user = $this->entityManager->getRepository(User::class)->find($user->getId());
        }
    
        $cart = $user->getCart();
    
        // Create a new Order and associate the products with it
        $order = new Order();
        $order->setUser($user);
        foreach ($cart->getProducts() as $product) {
            $order->addProduct($product);
        }
    
        // Clear the cart
        foreach ($cart->getProducts() as $product) {
            $cart->removeProduct($product);
        }
        
    
        // Persist the changes
        $this->entityManager->persist($cart);
        $this->entityManager->persist($order);
        $this->entityManager->flush();
    
        return new JsonResponse(['message' => 'Cart validated and order created'], Response::HTTP_OK);
    }

    #[Route('api/order', name: 'api/order', methods: ['GET'])]
    public function getOrders(Request $request)
    {
        $token = $this->tokenStorageInterface->getToken();
        $user = $token->getUser();
        if (!$user instanceof User) {
            return new JsonResponse(['error' => 'User not found'], Response::HTTP_NOT_FOUND);
        } else {
            $user = $this->entityManager->getRepository(User::class)->find($user->getId());
        }
    
        $orders = $user->getOrders();
        $jsonData = $this->serializer->serialize($orders, 'json', ['groups' => ['order', 'product']]);
        return new JsonResponse($jsonData, Response::HTTP_OK, [], true);
    }
        
        // #[Route('api/order/{id}', name: 'api/order', methods: ['GET'])]
        //     public function getOrder(Request $request, $id)
        //     {
        //         $token = $this->tokenStorageInterface->getToken();
        //         $user = $token->getUser();
        //         if (!$user instanceof User) {
        //             return new JsonResponse(['error' => 'User not found'], Response::HTTP_NOT_FOUND);
        //         } else {
        //             $user = $this->entityManager->getRepository(User::class)->find($user->getId());
        //         }
            
        //         $order = $this->entityManager->getRepository(Order::class)->find($id);
            
        //         $jsonData = $this->serializer->serialize($order, 'json', ['groups' => ['order', 'product']]);
        //         return new JsonResponse($jsonData, Response::HTTP_OK, [], true);
        // }
}