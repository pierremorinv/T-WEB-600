import { useEffect, useState } from "react";
import { BodyProductModel } from "../Model/BodyProductModel";
import { Order } from "../Model/OrderModel";


export default function Commande() {
    const [orders, setOrders] = useState<Order[]>([]);
    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/order", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await response.json();
                console.log(data);
                setOrders(data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, [token]);

    return (
        <div className="card mb-4">
            <div className="card-header py-3">
                <h5 className="mb-0">Orders</h5>
            </div>
            {orders.map((order: Order, orderIndex) => (
                <div key={orderIndex} className="card mb-4">
                    <div className="card-header">
                        <h6 className="mb-0">Order #{order.id}</h6>
                    </div>
                    {order.products.map((product: BodyProductModel, productIndex) => (
                        <div className="card-body" key={productIndex}>
                            <div className="row">
                                <div className="col-lg-3 col-md-12 mb-4 mb-lg-0">
                                    <div
                                        className="bg-image hover-overlay hover-zoom ripple rounded"
                                        data-mdb-ripple-color="light"
                                    >
                                        <img
                                            src={`http://localhost:8000/uploads/${product.imagePath}`}
                                            className="w-100"
                                            alt="product"
                                        />
                                        <a href="#!">
                                            <div
                                                className="mask"
                                                style={{
                                                    backgroundColor: "rgba(251, 251, 251, 0.2)",
                                                }}
                                            ></div>
                                        </a>
                                    </div>
                                </div>
                                <div className="col-lg-5 col-md-6 mb-4 mb-lg-0">
                                    <p>
                                        <strong>{product.name}</strong>
                                    </p>
                                </div>

                                <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
                                    <div
                                        className="d-flex mb-4"
                                        style={{
                                            maxWidth: "300px",
                                            height: "2rem",
                                            display: "flex",
                                        }}
                                    >
                                    </div>
                                    <p className="text-start text-md-center">
                                        <strong>{product.price} €</strong>
                                    </p>
                                </div>
                            </div>
                            <hr className="my-4" />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}
