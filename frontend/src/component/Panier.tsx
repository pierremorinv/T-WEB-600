import { useEffect, useState } from "react";
import { BodyProductModel } from "../Model/BodyProductModel";
import "../assets/panier.css";
import { FaPlus } from "react-icons/fa6";
import { GrFormSubtract } from "react-icons/gr";
import { loadStripe } from "@stripe/stripe-js";

export default function Panier() {
  const [Product, setProduct] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/cart", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        console.log(data);
        setProduct(data["products"]);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  function calculateTotalPrice(products: BodyProductModel[]) {
    let totalPrice = 0;
    products.forEach((product) => {
      totalPrice += product.price;
    });
    return totalPrice;
  }

  const totalPrice = calculateTotalPrice(Product);

  const stripePromise = loadStripe(
    "pk_test_51PGGBMAMt1ToZ0CthmcjYlR7nUdGqhEeXjhh1DVVJqMb9vWRme7w3wvv56Y7TynQzTGG7bAdM9bOzwrsZhFMR4ZB00tBK3wN2o"
  );

  const handleCheckout = async () => {
    // Wait for Stripe to load
    const stripe = await stripePromise;
    const session = { id: "your_session_id" }; // Replace "your_session_id" with the actual session ID

    // Create a new checkout session
    if (stripe) {
      const result = await stripe.redirectToCheckout({
        sessionId: session.id,
      });

      if (result.error) {
        // Show an error to your customer
        alert(result.error.message);
      }
    }
  };

  return (
    <>
      <section className="h-100 gradient-custom">
        <div className="container py-5">
          <div className="row d-flex justify-content-center my-4">
            <div className="col-md-8">
              <div className="card mb-4">
                <div className="card-header py-3">
                  <h5 className="mb-0">Cart</h5>
                </div>
                {Product.map((product: BodyProductModel, index) => (
                  <div className="card-body" key={index}>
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
                        <button
                          type="button"
                          data-mdb-button-init
                          data-mdb-ripple-init
                          className="btn btn-primary btn-sm me-1 mb-2"
                          data-mdb-tooltip-init
                          title="Remove item"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                        <button
                          type="button"
                          data-mdb-button-init
                          data-mdb-ripple-init
                          className="btn btn-danger btn-sm mb-2"
                          data-mdb-tooltip-init
                          title="Move to the wish list"
                        >
                          <i className="fas fa-heart"></i>
                        </button>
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
                          <button
                            data-mdb-button-init
                            data-mdb-ripple-init
                            className="btn btn-primary px-3 me-2"
                            style={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              paddingBottom: "0.5rem",
                            }}
                            onClick={(event) => {
                              const inputField =
                                event.currentTarget.parentNode?.querySelector(
                                  "input[type=number]"
                                ) as HTMLInputElement;
                              if (inputField) {
                                const currentValue =
                                  parseInt(inputField.value, 10) || 0;
                                inputField.value = Math.max(
                                  currentValue - 1,
                                  0
                                ).toString();
                              }
                            }}
                          >
                            <i className="fas fa-minus">
                              <GrFormSubtract />
                            </i>
                          </button>

                          <div data-mdb-input-init className="form-outline">
                            <input
                              id="form1"
                              min="0"
                              name="quantity"
                              value="1"
                              type="number"
                              className="form-control"
                            />
                            <label className="form-label" htmlFor="form1">
                              Quantity
                            </label>
                          </div>

                          <button
                            data-mdb-button-init
                            data-mdb-ripple-init
                            className="btn btn-primary px-3 ms-2"
                            style={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              paddingBottom: "0.5rem",
                            }}
                            onClick={(event) => {
                              const inputField =
                                event.currentTarget.parentNode?.querySelector(
                                  "input[type=number]"
                                ) as HTMLInputElement;
                              if (inputField) {
                                const currentValue =
                                  parseInt(inputField.value, 10) || 0;
                                inputField.value = (
                                  currentValue + 1
                                ).toString();
                              }
                            }}
                          >
                            <i className="fas fa-plus">
                              {" "}
                              <FaPlus />{" "}
                            </i>
                          </button>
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
              <div className="card mb-4">
                <div className="card-body">
                  <p>
                    <strong>Expected shipping delivery</strong>
                  </p>
                  <p className="mb-0">12.10.2020 - 14.10.2020</p>
                </div>
              </div>
              <div className="card mb-4 mb-lg-0">
                <div className="card-body">
                  <p>
                    <strong>We accept</strong>
                  </p>
                  <img
                    className="me-2"
                    width="45px"
                    src="https://mdbcdn.b-cdn.net/wp-content/plugins/woocommerce-gateway-stripe/assets/images/visa.svg"
                    alt="Visa"
                  />
                  <img
                    className="me-2"
                    width="45px"
                    src="https://mdbcdn.b-cdn.net/wp-content/plugins/woocommerce-gateway-stripe/assets/images/amex.svg"
                    alt="American Express"
                  />
                  <img
                    className="me-2"
                    width="45px"
                    src="https://mdbcdn.b-cdn.net/wp-content/plugins/woocommerce-gateway-stripe/assets/images/mastercard.svg"
                    alt="Mastercard"
                  />
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card mb-4">
                <div className="card-header py-3">
                  <h5 className="mb-0">Summary</h5>
                </div>
                <div className="card-body">
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 pb-0">
                      Products
                      <span>{totalPrice.toFixed(2)} € </span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                      Shipping
                      <span>Gratis</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 mb-3">
                      <div>
                        <strong>Total amount</strong>
                        <strong>
                          <p className="mb-0">(including VAT)</p>
                        </strong>
                      </div>
                      <span>
                        <strong>{totalPrice.toFixed(2)} € </strong>
                      </span>
                    </li>
                  </ul>

                  <button
                    type="button"
                    onClick={handleCheckout}
                    data-mdb-button-init
                    data-mdb-ripple-init
                    className="btn btn-primary btn-lg btn-block"
                  >
                    Go to checkout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
