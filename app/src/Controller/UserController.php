<?php

namespace App\Controller;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\Response;
use App\Entity\Cart;

class UserController extends AbstractController
{
    private $JWTManager;

    public function __construct(JWTTokenManagerInterface $JWTManager)
    {
        $this->JWTManager = $JWTManager;
    }

    #[Route('api/register', name: 'user_register', methods: ['POST'])]
    public function register(Request $request, EntityManagerInterface $entityManager): Response
    {
        dump($request->getContent());
        $data = json_decode($request->getContent(), true);

        $user = new User();
        $user->setLogin($data['login']);
        $user->setFirstname($data['firstname']);
        $user->setLastname($data['lastname']);
        $user->setEmail($data['email']);
        $user->setPassword($data['password']);

        $cart = new Cart();
        $user->setCart($cart);

        $entityManager->persist($cart);
        $entityManager->persist($user);
        $entityManager->flush();
    
        $token = $this->JWTManager->create($user);

        return new JsonResponse(['token' => $token], Response::HTTP_CREATED);
    }

    #[Route('api/login', name: 'api_login', methods: ['POST'])]
    public function login(Request $request, EntityManagerInterface $entityManager): Response
    {
        $data = json_decode($request->getContent(), true);

        $user = $entityManager->getRepository(User::class)->findOneBy(['login' => $data['login']]);

        if (!$user || $user->getPassword() !== $data['password']) {
            return new JsonResponse(['error' => 'Login or password is invalid'], Response::HTTP_UNAUTHORIZED);
        }

        $token = $this->JWTManager->create($user);

        return new JsonResponse(['token' => $token], Response::HTTP_OK);
    }

    #[Route("api/users", name: "user_info", methods: ["GET"])]
    public function infoUser(Request $request, EntityManagerInterface $entityManager): Response
    {
        $data = json_decode($request->getContent(), true);
        $user = $entityManager->getRepository(User::class)->findOneBy(["login" => $data["login"]]);

        return new JsonResponse([
            'login' => $user->getLogin(),
            'firstname' => $user->getFirstname(),
            'lastname' => $user->getLastname(),
            'email' => $user->getEmail()
        ], Response::HTTP_OK);
    }

    #[Route("api/users", name: "user_update", methods: ["PUT"])]
    public function userUpdate(Request $request, EntityManagerInterface $entityManager): Response

    {
        $data = json_decode($request->getContent(), true);
        $user = $entityManager->getRepository(User::class)->findOneBy(["login" => $data["login"]]);

        $user->setFirstname($data["firstname"]);
        $user->setLastname($data["lastname"]);
        $user->setEmail($data["email"]);

        $entityManager->persist($user);
        $entityManager->flush();

        return new JsonResponse([
            'login' => $user->getLogin(),
            'firstname' => $user->getFirstname(),
            'lastname' => $user->getLastname(),
            'email' => $user->getEmail()
        ], Response::HTTP_OK);
    }
}
