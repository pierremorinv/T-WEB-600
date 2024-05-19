<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Stripe\StripeClient;
use Symfony\Component\HttpFoundation\JsonResponse;

class OrderController extends AbstractController
{
    #[Route('api/order/payment', name: 'api/order/payment', methods: ['POST'])]
    public function makePayment(Request $request)
    {

        $stripeSecretKey = 'sk_test_51PGGBMAMt1ToZ0CtS2kj1pOfbRqBe3pIBwDakdvuS0kvcmjMMgSPYhFFzqU1TGvquG9KjWlH57HXhME9W2RiLy6l00VJZ4lkG7';

        $stripe = new StripeClient($stripeSecretKey);

        $YOUR_DOMAIN = 'http://localhost:8000';

        $checkout_session = $stripe->checkout->sessions->create([
            'ui_mode' => 'embedded',
            'line_items' => [[
                // Remplacez ceci par l'ID de prix exact (par exemple, pr_1234) du produit que vous souhaitez vendre
                'price' => 2643,
                'quantity' => 1,
            ]],
            'mode' => 'payment',
            'return_url' => $YOUR_DOMAIN . '/return?session_id={CHECKOUT_SESSION_ID}',
        ]);

        return new JsonResponse(['clientSecret' => $checkout_session->client_secret]);
    }
}
