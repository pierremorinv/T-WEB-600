import { useEffect, useState } from 'react';

export default function Success() {
    const [orderId, setOrderId] = useState(null);
    // const [orderData, setOrderData] = useState(null); // Add this state for the order data

    useEffect(() => {
        const token = localStorage.getItem('token');
        fetch("http://localhost:8000/api/cart/validate", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        })
            .then(response => response.json())
            .then(data => {
                console.log(data);
                setOrderId(data.id); // Assume the response data contains the order ID
            })
            .catch((error) => {
                console.error('Error:', error);
            });
    }, []);

    useEffect(() => {
        if (orderId) {
            const token = localStorage.getItem('token');
            fetch(`http://localhost:8000/api/order/${orderId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
            })
                .then(response => response.json())
                .then(data => {
                    console.log(data);
                    // setOrderData(data); // Store the order data in the state
                })
                .catch((error) => {
                    console.error('Error:', error);
                });
        }
    }, [orderId]);

    return (
        <div>
            <h1>Commande validée</h1>
            <p>Votre commande a bien été validée, vous recevrez un mail de confirmation.</p>

        </div>
    );
}