import { useEffect } from 'react';

export default function Success() {
    useEffect(() => {
        const token = localStorage.getItem('token');
        fetch("http://localhost:8000/api/cart/validate", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
                // Include other headers here, such as authorization if needed
            },
            // Include body if needed
        })
            .then(response => response.json())
            .then(data => console.log(data))
            .catch((error) => {
                console.error('Error:', error);
            });
    }, []);

    return (
        <div>
            <h1>Commande validée</h1>
            <p>Votre commande a bien été validée, vous recevrez un mail de confirmation.</p>
        </div>
    );
}