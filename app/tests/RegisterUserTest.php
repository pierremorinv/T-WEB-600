<?php

namespace App\Tests;

use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

class RegisterUserTest extends WebTestCase
{
    public function testSomething(): void
    {
        //1
        $client = static::createClient();
        $client->request('GET', '/login');

        //2 (firstName, lastName, email, password, confirmPassword)
        $client->submitForm('Sign Up', [
            'signup[fname]' => 'John',
            'signup[lname]' => 'Doe',
            'signup[email]' => 'oui@oui.fr',
            'signup[password]' => 'azerty',
            'signup[Cpassword]' => 'azerty'
        ]);
        // follow redirect
        $this->assertResponseRedirects('/login');
        $client->followRedirect();

        //3
        $this->assertSelectorExists('div:contains(Votre compte a été crée avec succès)');
        
        
    }
}
