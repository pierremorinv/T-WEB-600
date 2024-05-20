<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use App\Entity\Product;
use Symfony\Component\Serializer\SerializerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\ORM\EntityManagerInterface; // Import de la classe EntityManagerInterface
use Symfony\Contracts\Service\ServiceSubscriberInterface;

class ProductController extends AbstractController implements ServiceSubscriberInterface
{
    private $entityManager;

    
    #[Route('api/product', name: 'app_product', methods: ['GET'])]
    public function GetAllProduct(SerializerInterface $serializer): Response
    {
        // Récupérer tous les produits depuis la base de données
        $products = $this->entityManager->getRepository(Product::class)->findAll();
        
        // Sérialiser les produits en format JSON
        $jsonData = $serializer->serialize($products, 'json',  ['groups' => ['extended-product', 'product']]);
        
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
    
    public function __construct(EntityManagerInterface $entityManager)
    {
        $this->entityManager = $entityManager;
    }

    #[Route('api/product/{id}', name: 'app_product_id', methods: ['GET'])]  
    public function GetProductById($id, SerializerInterface $serializer): Response
    {
        // Récupérer un produit par son ID
        $product = $this->entityManager->getRepository(Product::class)->find($id);
        
        // Sérialiser le produit en format JSON
        $jsonData = $serializer->serialize($product, 'json',  ['groups' => ['extended-product', 'product']]);
        
        // Créer une réponse JSON
        $response = new JsonResponse($jsonData, Response::HTTP_OK, [], true);

        return $response;
    }
}
