import { Head, useForm } from "@inertiajs/react";
import React from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";

export default function CategoryEdit({ category }) {
    const { data, setData, put, processing, errors, reset } = useForm({
        name: category.name || "",
        description: category.description || "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(`/admin/categories/${category.id}`, {
            onSuccess: () => {
                Swal.fire({
                    title: "Success!",
                    text: "Category berhasil diperbarui.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            },
        });
    };

    const handleChange = (e) => {
        setData(e.target.name, e.target.value);
    };

    return (
        <>
            <Head>
                <title>Edit Category - EasyPOS</title>
            </Head>
            <AdminLayout>
                <div className="d-flex justify-content-center mt-5">
                    <div className="col-md-6">
                        <div className="card border rounded shadow border-top-success">
                            <div className="card-header d-flex justify-content-between">
                                <button
                                    className="btn btn-sm btn-secondary"
                                    onClick={() => window.history.back()}
                                >
                                    <i className="bi bi-arrow-left"></i> Back
                                </button>
                                <span className="fw-bold">
                                    <i className="bi bi-folder-plus"></i> Edit
                                    Kategori
                                </span>
                            </div>
                            <div className="card-body">
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label className="form-label fw-bold">
                                            Category Name
                                        </label>
                                        <input
                                            className={`form-control ${
                                                errors.name ? "is-invalid" : ""
                                            }`}
                                            type="text"
                                            name="name"
                                            placeholder="Enter Category Name"
                                            value={data.name}
                                            onChange={handleChange}
                                        />
                                        {errors.name && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.name}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-bold">
                                            Description
                                        </label>
                                        <textarea
                                            className={`form-control ${
                                                errors.description
                                                    ? "is-invalid"
                                                    : ""
                                            }`}
                                            name="description"
                                            placeholder="Enter Description"
                                            value={data.description}
                                            onChange={handleChange}
                                        />
                                        {errors.description && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.description}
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
        </>
    );
}
