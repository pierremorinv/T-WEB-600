import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'; // Importez useParams pour récupérer les paramètres d'URL
import Produit from '../component/Produit';

export default function ProduitPage() {
    const { id } = useParams(); // Récupérez l'ID du produit à partir de l'URL
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/product/${id}`); // Faites une requête à votre API pour récupérer les détails du produit
                const data = await response.json();
                setProduct(data);
            } catch (error) {
                console.error('Error fetching product data:', error);
            }
        };

        fetchProduct();
    }, [id]); // Assurez-vous de recharger les données lorsque l'ID du produit change

    return (
        <div>
            {product && <Produit product={product} />} {/* Passez les détails du produit à Produit s'ils sont disponibles */}
        </div>
    );
}
