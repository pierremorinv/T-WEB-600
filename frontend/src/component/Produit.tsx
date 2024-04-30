export default function Produit() {
    return (
        <div className="container py-5">
            <div className="row">
                <div className="col-lg-6">
                    <img src="http://via.placeholder.com/640x360.jpg" className="img-fluid" alt="Product Image" />
                </div>
                <div className="col-lg-6">
                    <h2 className="fw-bold">Product Name</h2>
                    <p className="text-muted">Product Category</p>
                    <h3 className="my-4">$99.99</h3>
                    <p className="mb-4">A short introduction to the product goes here.</p>
                    <div className="d-flex gap-3 mb-4">
                        <input type="number" className="form-control" value="1" style={{ maxWidth: "80px" }} />
                        <button className="btn btn-primary" type="button">Add to Cart</button>
                    </div>
                </div>
            </div>
            <ul className="nav nav-tabs mt-5" id="productTab" role="tablist">
                <li className="nav-item" role="presentation">
                    <button className="nav-link active" id="description-tab" data-bs-toggle="tab" data-bs-target="#description"
                        type="button" role="tab" aria-controls="description" aria-selected="true">Description</button>
                </li>
                <li className="nav-item" role="presentation">
                    <button className="nav-link" id="specs-tab" data-bs-toggle="tab" data-bs-target="#specs" type="button"
                        role="tab" aria-controls="specs" aria-selected="false">Specifications</button>
                </li>
                <li className="nav-item" role="presentation">
                    <button className="nav-link" id="reviews-tab" data-bs-toggle="tab" data-bs-target="#reviews" type="button"
                        role="tab" aria-controls="reviews" aria-selected="false">Reviews</button>
                </li>
            </ul>
            <div className="tab-content" id="productTabContent">
                <div className="tab-pane fade show active" id="description" role="tabpanel" aria-labelledby="description-tab">
                    <p className="mt-3">
                        Here's where you'd include detailed information about the product. This could be a long-form text that
                        goes into depth about the product's features, the problems it solves, and any other relevant details a
                        potential customer might want to know before making a purchase.
                    </p>
                </div>
                <div className="tab-pane fade" id="specs" role="tabpanel" aria-labelledby="specs-tab">
                    <table className="table mt-3">
                        <tr>
                            <th>Weight</th>
                            <td>1kg</td>
                        </tr>
                        <tr>
                            <th>Dimensions</th>
                            <td>10 x 20 x 5 cm</td>
                        </tr>
                    </table>
                </div>
                <div className="tab-pane fade" id="reviews" role="tabpanel" aria-labelledby="reviews-tab">
                    <div className="mt-3">
                        <h5>John Doe</h5>
                        <p>I loved this product! It really changed the way I work.</p>
                        <h5>Jane Smith</h5>
                        <p>Great quality and excellent after-sales service.</p>

                    </div>
                </div>
            </div>
        </div>
    )

}