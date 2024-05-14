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

    #[Route('api/cart', name: 'app_cart')]
    public function GetAllCart(SerializerInterface $serializer): Response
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
        $jsonData = $serializer->serialize($cart, 'json',  ['groups' => ['extended-cart', 'cart', 'product', 'user']]);
        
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
    
    public function __construct(EntityManagerInterface $entityManager, TokenStorageInterface $tokenStorageInterface, JWTTokenManagerInterface $jwtManager)
    {
        $this->tokenStorageInterface = $tokenStorageInterface;
        $this->entityManager = $entityManager;
    }
}
