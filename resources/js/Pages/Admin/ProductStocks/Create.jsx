import { Head, useForm } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";
import { formatRupiah } from "../../../Utils/rupiah";

export default function ProductStockCreate({ products, suppliers }) {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedSupplier, setSelectedSupplier] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const { data, setData, post, processing, errors, reset } = useForm({
        product_id: selectedProduct?.id || "",
        supplier_id: "",
        stock_quantity: "",
        received_at: "",
    });

    useEffect(() => {
        if (products.length > 0) {
            setIsLoading(false);
        }
    }, [products]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (selectedSupplier && selectedSupplier.status === "inactive") {
            Swal.fire({
                title: "Warning!",
                text: "Supplier yang dipilih tidak aktif. Apakah Anda ingin melanjutkan?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Ya, Lanjutkan",
                cancelButtonText: "Tidak, Batalkan",
            }).then((result) => {
                if (result.isConfirmed) {
                    post("/admin/stocks", {
                        onSuccess: () => {
                            Swal.fire({
                                title: "Success!",
                                text: "Stock berhasil ditambahkan.",
                                icon: "success",
                                showConfirmButton: false,
                                timer: 1500,
                            });
                            reset();
                        },
                    });
                }
            });
        } else {
            post("/admin/stocks", {
                onSuccess: () => {
                    Swal.fire({
                        title: "Success!",
                        text: "Stock berhasil ditambahkan.",
                        icon: "success",
                        showConfirmButton: false,
                        timer: 1500,
                    });
                    reset();
                },
            });
        }
    };

    const handleChange = (e) => {
        setData(e.target.name, e.target.value);
    };

    return (
        <>
            <Head>
                <title>Tambah Stok Produk - EasyPOS</title>
            </Head>
            <AdminLayout>
                <div className="d-flex justify-content-center mt-5">
                    <div className="col-md-6 col-12">
                        <div className="card border-0 rounded shadow border-top-success">
                            <div className="card-header text-center d-flex justify-content-between">
                                <button
                                    className="btn btn-sm btn-secondary"
                                    onClick={() => window.history.back()}
                                >
                                    <i className="bi bi-arrow-left"></i> Back
                                </button>
                                <span className="fw-bold">
                                    <i className="bi bi-box-seam"></i> Tambah
                                    Stok Produk
                                </span>
                            </div>
                            <div className="card-body p-4">
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-4">
                                        <label className="form-label fw-bold">
                                            Product
                                        </label>
                                        <div className="input-group">
                                            <input
                                                className={`form-control ${
                                                    errors.product_id
                                                        ? "is-invalid"
                                                        : ""
                                                }`}
                                                type="text"
                                                value={
                                                    selectedProduct
                                                        ? selectedProduct.name
                                                        : ""
                                                }
                                                placeholder="Search for product"
                                                readOnly
                                                data-bs-toggle="modal"
                                                data-bs-target="#productModal"
                                            />
                                        </div>
                                        <input
                                            type="hidden"
                                            name="product_id"
                                            value={data.product_id}
                                            onChange={handleChange}
                                        />
                                        {errors.product_id && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.product_id}
                                            </div>
                                        )}
                                    </div>

                                    {selectedProduct && (
                                        <div className="mb-4">
                                            <label className="form-label fw-bold">
                                                Total Stock
                                            </label>
                                            <input
                                                className="form-control"
                                                type="text"
                                                value={
                                                    selectedProduct.stock_total
                                                        ?.total_stock || 0
                                                }
                                                disabled
                                            />
                                        </div>
                                    )}

                                    <div className="mb-4">
                                        <label className="form-label fw-bold">
                                            Supplier
                                        </label>
                                        <select
                                            className="form-select"
                                            name="supplier_id"
                                            value={data.supplier_id}
                                            onChange={(e) => {
                                                setData(
                                                    "supplier_id",
                                                    e.target.value
                                                );
                                                const selected = suppliers.find(
                                                    (supplier) =>
                                                        supplier.id ===
                                                        parseInt(e.target.value)
                                                );
                                                setSelectedSupplier(selected);
                                            }}
                                        >
                                            <option value="">
                                                Select Supplier
                                            </option>
                                            {suppliers.map((supplier) => (
                                                <option
                                                    key={supplier.id}
                                                    value={supplier.id}
                                                >
                                                    {supplier.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.supplier_id && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.supplier_id}
                                            </div>
                                        )}

                                        {selectedSupplier && (
                                            <div
                                                className={`mt-2 ${
                                                    selectedSupplier.status ===
                                                    "active"
                                                        ? "text-success"
                                                        : "text-danger"
                                                }`}
                                            >
                                                <strong>Status:</strong>{" "}
                                                {selectedSupplier.status ===
                                                "active"
                                                    ? "Active"
                                                    : "Inactive"}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-bold">
                                            Stock Quantity
                                        </label>
                                        <input
                                            className={`form-control ${
                                                errors.stock_quantity
                                                    ? "is-invalid"
                                                    : ""
                                            }`}
                                            type="number"
                                            name="stock_quantity"
                                            value={data.stock_quantity}
                                            onChange={handleChange}
                                            placeholder="Enter Stock Quantity"
                                        />
                                        {errors.stock_quantity && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.stock_quantity}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-bold">
                                            Received Date
                                        </label>
                                        <input
                                            className={`form-control ${
                                                errors.received_at
                                                    ? "is-invalid"
                                                    : ""
                                            }`}
                                            type="date"
                                            name="received_at"
                                            value={data.received_at}
                                            onChange={handleChange}
                                        />
                                        {errors.received_at && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.received_at}
                                            </div>
                                        )}
                                    </div>

                                    <div className="d-flex justify-content-end">
                                        <button
                                            className="btn btn-md btn-success me-2"
                                            type="submit"
                                            disabled={processing}
                                        >
                                            {processing ? (
                                                <>
                                                    <div
                                                        className="spinner-border spinner-border-sm text-light me-2"
                                                        role="status"
                                                    >
                                                        <span className="visually-hidden">
                                                            Loading...
                                                        </span>
                                                    </div>
                                                    Loading...
                                                </>
                                            ) : (
                                                <>
                                                    <i className="bi bi-save"></i>{" "}
                                                    Save
                                                </>
                                            )}
                                        </button>
                                        <button
                                            className="btn btn-md btn-warning"
                                            type="reset"
                                            onClick={() => reset()}
                                        >
                                            <i className="bi bi-arrow-counterclockwise"></i>{" "}
                                            Reset
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>

            <div
                className="modal fade"
                id="productModal"
                tabIndex="-1"
                aria-labelledby="productModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-lg modal-dialog-centered">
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
                            ></button>
                        </div>
                        <div className="modal-body">
                            {isLoading ? (
                                <div className="d-flex justify-content-center">
                                    <div
                                        className="spinner-border text-primary"
                                        role="status"
                                    >
                                        <span className="visually-hidden">
                                            Loading...
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                <div className="table-responsive p-4">
                                    <table className="table align-middle">
                                        <thead className="table-light">
                                            <tr>
                                                <th>Barcode</th>
                                                <th>Name</th>
                                                <th>Price</th>
                                                <th>Stock</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {products.map((product) => (
                                                <tr key={product.id}>
                                                    <td>{product.barcode}</td>
                                                    <td>{product.name}</td>
                                                    <td>
                                                        {formatRupiah(
                                                            product.selling_price
                                                        )}
                                                    </td>
                                                    <td>
                                                        {product.stock_total
                                                            ?.total_stock || 0}
                                                    </td>
                                                    <td>
                                                        <button
                                                            className="btn btn-primary"
                                                            onClick={() => {
                                                                setData(
                                                                    "product_id",
                                                                    product.id
                                                                );
                                                                setSelectedProduct(
                                                                    product
                                                                );
                                                            }}
                                                            data-bs-dismiss="modal"
                                                        >
                                                            Select
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
