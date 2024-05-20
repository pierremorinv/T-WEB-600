<?php

namespace App\Controller;

use App\Entity\Cart;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use App\Entity\Product;
use App\Entity\User;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Serializer\SerializerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;

class CartController extends AbstractController
{
    private $entityManager;
    private $tokenStorageInterface;
    private $serializer;

    public function __construct(
        EntityManagerInterface $entityManager,
        TokenStorageInterface $tokenStorageInterface,
        SerializerInterface $serializer
    ) {
        $this->tokenStorageInterface = $tokenStorageInterface;
        $this->entityManager = $entityManager;
        $this->serializer = $serializer; // Assigner le serializer
    }

    #[Route('api/cart', name: 'app_cart')]
    public function GetAllCart(): Response
    {
        $token = $this->tokenStorageInterface->getToken();
        $userInterface = $token->getUser();
        $user = null;

        if ($userInterface instanceof User) {
            $user = $userInterface;
        }

        $id = $user->getId();
        // Récupérer les produits depuis la base de données qui correspondent au panier de l'utilisateur
        $cart = $this->entityManager->getRepository(Cart::class)->findOneBy(['user' => $id]);

        // Sérialiser les produits en format JSON
        $jsonData = $this->serializer->serialize($cart, 'json', ['groups' => ['extended-cart', 'cart', 'product', 'user']]);

        // Créer une réponse JSON
        $response = new JsonResponse($jsonData, Response::HTTP_OK, [], true);

        return $response;
    }

    public static function getSubscribedServices(): array
    {
        return [
            EntityManagerInterface::class,
        ];
    }

    #[Route('api/carts/{productId}', name: 'app_cart_add_product', methods: ['POST'])]
    public function addProductToCart(string $productId, Request $request): Response
    {
        // Récupérer l'utilisateur actuellement authentifié
        $token = $this->tokenStorageInterface->getToken();
        $user = $token->getUser();

        // Vérifier si l'utilisateur est authentifié
        if (!$user instanceof User) {
            return new JsonResponse(['error' => 'User not authenticated'], Response::HTTP_UNAUTHORIZED);
        }

        // Récupérer le produit à partir de l'ID
        $product = $this->entityManager->getRepository(Product::class)->find($productId);

        // Vérifier si le produit existe
        if (!$product) {
            return new JsonResponse(['error' => 'Product not found'], Response::HTTP_NOT_FOUND);
        }

        // Créer un nouveau panier ou récupérer le panier existant de l'utilisateur
        $cart = $user->getCart();
        if (!$cart) {
            $cart = new Cart();
            $cart->setUser($user); // Associer l'utilisateur au panier
            $this->entityManager->persist($cart);
        }

        // Ajouter le produit au panier
        $cart->addProduct($product);
        $this->entityManager->flush();

        // Retourner une réponse JSON avec le contenu mis à jour du panier
        $jsonData = $this->serializer->serialize($cart, 'json', ['groups' => ['extended-cart', 'cart', 'product', 'user']]);
        return new JsonResponse($jsonData, Response::HTTP_OK, [], true);
    }

    #[Route('api/cart/{productId}', name: 'app_cart_remove_product', methods: ['DELETE'])]
public function removeProductFromCart(string $productId): Response
{
    // Récupérer l'utilisateur actuellement authentifié
    $token = $this->tokenStorageInterface->getToken();
    $userInterface = $token->getUser();
    $user = null;

    if ($userInterface instanceof User) {
        $user = $userInterface;
    }

    // Vérifier si l'utilisateur est authentifié
    if (!$user instanceof User) {
        return new JsonResponse(['error' => 'User not authenticated'], Response::HTTP_UNAUTHORIZED);
    }

    // Récupérer le produit à partir de l'ID
    $product = $this->entityManager->getRepository(Product::class)->find($productId);

    // Vérifier si le produit existe
    if (!$product) {
        return new JsonResponse(['error' => 'Product not found'], Response::HTTP_NOT_FOUND);
    }

    // Récupérer le panier de l'utilisateur
    $cart = $user->getCart();
    if (!$cart) {
        return new JsonResponse(['error' => 'Cart not found'], Response::HTTP_NOT_FOUND);
    }

    // Retirer le produit du panier
    $cart->removeProduct($product);
    $this->entityManager->flush();

    // Retourner une réponse JSON avec le contenu mis à jour du panier
    $jsonData = $this->serializer->serialize($cart, 'json', ['groups' => ['extended-cart', 'cart', 'product', 'user']]);
    return new JsonResponse($jsonData, Response::HTTP_OK, [], true);
}

}

