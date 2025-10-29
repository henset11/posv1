import { Head, useForm } from "@inertiajs/react";
import React from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";

export default function ProductCreate({ categories, units }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        barcode: "",
        selling_price: "",
        category_id: "",
        unit_id: "",
        image: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        post("/admin/products", {
            onSuccess: () => {
                Swal.fire({
                    title: "Success!",
                    text: "Product berhasil dibuat.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
                reset();
            },
        });
    };

    const handleChange = (e) => {
        setData(
            e.target.name,
            e.target.type === "file" ? e.target.files[0] : e.target.value
        );
    };

    return (
        <>
            <Head>
                <title>Create Product - EasyPOS</title>
            </Head>
            <AdminLayout>
                <div className="row mt-4">
                    <div className="col-12">
                        <div className="card border-0 rounded shadow-sm border-top-success">
                            <div className="card-header d-flex justify-content-between align-items-center">
                                <button
                                    className="btn btn-sm bg-secondary text-white"
                                    onClick={() => window.history.back()}
                                >
                                    <i className="bi bi-arrow-left"></i> Back
                                </button>
                                <span className="fw-bold">
                                    <i className="bi bi-box-seam-fill"></i>
                                    Tambah Produk Baru
                                </span>
                            </div>
                            <div className="card-body">
                                <form
                                    onSubmit={handleSubmit}
                                    encType="multipart/form-data"
                                >
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="mb-3">
                                                <label className="form-label fw-bold">
                                                    Product Image
                                                </label>
                                                <input
                                                    className="form-control"
                                                    type="file"
                                                    name="image"
                                                    onChange={handleChange}
                                                />
                                                {errors.image && (
                                                    <div className="alert alert-danger mt-2">
                                                        {errors.image}
                                                    </div>
                                                )}
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label fw-bold">
                                                    Barcode
                                                </label>
                                                <input
                                                    className={`form-control ${
                                                        errors.barcode
                                                            ? "is-invalid"
                                                            : ""
                                                    }`}
                                                    type="text"
                                                    placeholder="Enter Barcode"
                                                    value={data.barcode}
                                                    name="barcode"
                                                    onChange={handleChange}
                                                />
                                                {errors.barcode && (
                                                    <div className="alert alert-danger mt-2">
                                                        {errors.barcode}
                                                    </div>
                                                )}
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label fw-bold">
                                                    Product Name
                                                </label>
                                                <input
                                                    className={`form-control ${
                                                        errors.name
                                                            ? "is-invalid"
                                                            : ""
                                                    }`}
                                                    type="text"
                                                    placeholder="Enter Product Name"
                                                    value={data.name}
                                                    name="name"
                                                    onChange={handleChange}
                                                />
                                                {errors.name && (
                                                    <div className="alert alert-danger mt-2">
                                                        {errors.name}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="mb-3">
                                                <label className="form-label fw-bold">
                                                    Category
                                                </label>
                                                <select
                                                    className="form-control"
                                                    value={data.category_id}
                                                    name="category_id"
                                                    onChange={handleChange}
                                                >
                                                    <option value="">
                                                        Select Category
                                                    </option>
                                                    {categories.map(
                                                        (category) => (
                                                            <option
                                                                key={
                                                                    category.id
                                                                }
                                                                value={
                                                                    category.id
                                                                }
                                                            >
                                                                {category.name}
                                                            </option>
                                                        )
                                                    )}
                                                </select>
                                                {errors.category_id && (
                                                    <div className="alert alert-danger mt-2">
                                                        {errors.category_id}
                                                    </div>
                                                )}
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label fw-bold">
                                                    Unit
                                                </label>
                                                <select
                                                    className="form-control"
                                                    value={data.unit_id}
                                                    name="unit_id"
                                                    onChange={handleChange}
                                                >
                                                    <option value="">
                                                        Select Unit
                                                    </option>
                                                    {units.map((unit) => (
                                                        <option
                                                            key={unit.id}
                                                            value={unit.id}
                                                        >
                                                            {unit.name}
                                                        </option>
                                                    ))}
                                                </select>
                                                {errors.unit_id && (
                                                    <div className="alert alert-danger mt-2">
                                                        {errors.unit_id}
                                                    </div>
                                                )}
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label fw-bold">
                                                    Selling Price
                                                </label>
                                                <input
                                                    className={`form-control ${
                                                        errors.selling_price
                                                            ? "is-invalid"
                                                            : ""
                                                    }`}
                                                    type="number"
                                                    placeholder="Enter Price"
                                                    value={data.selling_price}
                                                    name="selling_price"
                                                    onChange={handleChange}
                                                />
                                                {errors.selling_price && (
                                                    <div className="alert alert-danger mt-2">
                                                        {errors.selling_price}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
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
                                            className="btn btn-warning"
                                            type="button"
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
        </>
    );
}
