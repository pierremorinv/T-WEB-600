<?php

namespace App\Tests;

use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

class RegisterUserTest extends WebTestCase
{
    public function testSomething(): void
    { /*
        1 cree faut client (navigateur) de pointer vers une Url
        2 remplir les formulaire d'inscription
        3 est ce qut tu peu regarde si dans ma page j'ai le message (alerte)suivent: votre compte a été crée avec succès

        */
        //1
        $client = static::createClient();
        $client->request('GET', '/login');

        //2 (firstName, lastName, email, password, confirmPassword)
        $client->submitForm('Sign Up', [
            'registration_form[firstName]' => 'John',
            'registration_form[lastName]' => 'Doe',
            'registration_form[email]' => 'oui@oui.fr',
        ]);
        

        $crawler = $client->request('GET', '/');

        $this->assertResponseIsSuccessful();
        $this->assertSelectorTextContains('h1', 'Hello World');
    }
}
