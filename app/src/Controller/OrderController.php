<?php
 
namespace App\Controller;
 
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Stripe\StripeClient;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
 
class OrderController extends AbstractController
{
    private $tokenStorageInterface;
 
    public function __construct(TokenStorageInterface $tokenStorageInterface)
    {
        $this->tokenStorageInterface = $tokenStorageInterface;
    }
 
    #[Route('api/order/payment', name: 'api/order/payment', methods: ['POST'])]
    public function makePayment(Request $request)
    {
        $stripeSecretKey = 'sk_test_51PGGBMAMt1ToZ0CtS2kj1pOfbRqBe3pIBwDakdvuS0kvcmjMMgSPYhFFzqU1TGvquG9KjWlH57HXhME9W2RiLy6l00VJZ4lkG7';
 
        $stripe = new StripeClient($stripeSecretKey);
 
        $YOUR_DOMAIN = 'http://localhost:8000';
 
        // Récupérer le panier de l'utilisateur
        $token = $this->tokenStorageInterface->getToken();
        $user = $token->getUser();
        $cart = $this->$user->getCart();
 
        // Créer une ligne d'article pour chaque produit dans le panier
        $line_items = [];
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
        }
 
        $checkout_session = $stripe->checkout->sessions->create([
            'payment_method_types' => ['card'],
            'line_items' => $line_items,
            'mode' => 'payment',
            'success_url' => $YOUR_DOMAIN . '/success?session_id={CHECKOUT_SESSION_ID}',
            'cancel_url' => $YOUR_DOMAIN . '/cancel',
        ]);
 
        return new JsonResponse(['id' => $checkout_session->id]);
    }
}