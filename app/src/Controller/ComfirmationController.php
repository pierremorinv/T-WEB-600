<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class ComfirmationController extends AbstractController
{
    #[Route('/comfirmation', name: 'app_comfirmation')]
    public function index(): Response
    {
        return $this->render('comfirmation/index.html.twig', [
            'controller_name' => 'ComfirmationController',
        ]);
    }
}
