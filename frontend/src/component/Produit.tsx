import { useState } from "react";

interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    description: string;
    imagePath: string;
    // Autres propriétés du produit si nécessaire
}

interface Props {
    product: Product;
}



export default function Produit({ product }: Props) {
    const [quantity, setQuantity] = useState<number>(1);

    const handleIncrement = () => {
        setQuantity(prevQuantity => prevQuantity + 1);
    };

    const handleDecrement = () => {
        setQuantity(prevQuantity => (prevQuantity > 1 ? prevQuantity - 1 : 1));
    };

    return (
        <div className="container py-5">
            <div className="row">
                <div className="col-lg-6">
                    <img src={`http://localhost:8000/uploads/${product.imagePath} `} className="img-fluid" alt="Product Image" />
                </div>
                <div className="col-lg-6">
                    <h2 className="fw-bold">{product.name}</h2>
                    <h3 className="my-4">{product.price} €</h3>
                    <div className="d-flex gap-3 mb-4">
                        <button className="btn btn-primary" type="button" onClick={handleDecrement}>-</button>
                        <input
                            type="number"
                            className="form-control"
                            value={quantity}
                            onChange={(e) => setQuantity(parseInt(e.target.value))}
                            style={{ maxWidth: "80px" }}
                        />
                        <button className="btn btn-primary" type="button" onClick={handleIncrement}>+</button>
                        <button className="btn btn-primary" type="button">Add to Cart</button>
                    </div>
                </div>
            </div>
            <ul className="nav nav-tabs mt-5" id="productTab" role="tablist">
                <li className="nav-item" role="presentation">
                    <button className="nav-link active" id="description-tab" data-bs-toggle="tab" data-bs-target="#description"
                        type="button" role="tab" aria-controls="description" aria-selected="true">Description</button>
                </li>
            </ul>
            <div className="tab-content" id="productTabContent">
                <div className="tab-pane fade show active" id="description" role="tabpanel" aria-labelledby="description-tab">
                    <p className="mt-3">
                        {product.description}
                    </p>
                </div>
            </div>
        </div>
    )

}