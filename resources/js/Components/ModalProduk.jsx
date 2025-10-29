import React, { useState } from "react";
import { formatRupiah } from "../Utils/rupiah";

const ModalProduk = ({ products, onSelect, showModal, onClose }) => {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div
            className="modal fade"
            id="productModal"
            tabIndex="-1"
            aria-labelledby="productModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title" id="productModalLabel">
                            Select Product
                        </h5>
                        <button
                            className="btn-close"
                            type="button"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                            onClick={onClose}
                        ></button>
                    </div>
                    <div className="modal-body">
                        <div className="mb-3">
                            <input
                                className="form-control"
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="row">
                            {filteredProducts.map((product) => (
                                <div className="col-md-4 mb-3" key={product.id}>
                                    <div
                                        className="card h-100"
                                        onClick={() => {
                                            onSelect(product);
                                            onClose;
                                        }}
                                        style={{ cursor: "pointer" }}
                                        data-bs-dismiss="modal"
                                    >
                                        <img
                                            src={product.image}
                                            className="card-img-top"
                                            alt={product.name}
                                        />
                                        <div className="card-body d-flex flex-column">
                                            <h6 className="card-title">
                                                {product.name}
                                            </h6>
                                            <p className="card-text text-muted mt-auto">
                                                {formatRupiah(
                                                    product.selling_price
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button
                            className="btn btn-secondary"
                            type="button"
                            data-bs-dismiss="modal"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalProduk;
