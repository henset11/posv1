import { Head, useForm } from "@inertiajs/react";
import React from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";

export default function CustomerEdit({ customer }) {
    const { data, setData, put, processing, errors, reset } = useForm({
        name: customer.name || "",
        phone: customer.phone || "",
        address: customer.address || "",
        email: customer.email || "",
        gender: customer.gender || "pria",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        put(`/admin/customers/${customer.id}`, {
            onSuccess: () => {
                Swal.fire({
                    title: "Success!",
                    text: "Customer berhasil diperbarui.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            },
        });
    };

    const handleBack = () => {
        window.history.back();
    };

    return (
        <>
            <Head>
                <title>Edit Customer - EasyPOS</title>
            </Head>
            <AdminLayout>
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-md-8 col-lg-6">
                            <div className="card border rounded shadow border-top-success">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <button
                                        className="btn btn-sm btn-secondary"
                                        onClick={handleBack}
                                    >
                                        <i className="bi bi-arrow-left"></i>{" "}
                                        Back
                                    </button>
                                    <span className="fw-bold">
                                        <i className="bi bi-person"></i> Edit
                                        Customer
                                    </span>
                                </div>
                                <div className="card-body">
                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Customer Name
                                            </label>
                                            <input
                                                className={`form-control ${
                                                    errors.name
                                                        ? "is-invalid"
                                                        : ""
                                                }`}
                                                type="text"
                                                placeholder="Enter Customer Name"
                                                value={data.name}
                                                onChange={(e) =>
                                                    setData(
                                                        "name",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.name && (
                                                <div className="alert alert-danger">
                                                    {errors.name}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Phone Number
                                            </label>
                                            <input
                                                className={`form-control ${
                                                    errors.phone
                                                        ? "is-invalid"
                                                        : ""
                                                }`}
                                                type="text"
                                                placeholder="Enter Phone Number"
                                                name="phone"
                                                value={data.phone}
                                                onChange={(e) =>
                                                    setData(
                                                        "phone",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.phone && (
                                                <div className="alert alert-danger">
                                                    {errors.phone}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Email Address
                                            </label>
                                            <input
                                                className={`form-control ${
                                                    errors.email
                                                        ? "is-invalid"
                                                        : ""
                                                }`}
                                                type="email"
                                                name="email"
                                                placeholder="Enter Emaail Address (Optional)"
                                                value={data.email}
                                                onChange={(e) =>
                                                    setData(
                                                        "email",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.email && (
                                                <div className="alert alert-danger">
                                                    {errors.email}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Address
                                            </label>
                                            <input
                                                className={`form-control ${
                                                    errors.address
                                                        ? "is-invalid"
                                                        : ""
                                                }`}
                                                type="text"
                                                name="address"
                                                placeholder="Enter Address (Optional)"
                                                value={data.address}
                                                onChange={(e) =>
                                                    setData(
                                                        "address",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.address && (
                                                <div className="alert alert-danger">
                                                    {errors.address}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Gender
                                            </label>
                                            <select
                                                className="form-select"
                                                name="gender"
                                                value={data.gender}
                                                onChange={(e) =>
                                                    setData(
                                                        "gender",
                                                        e.target.value
                                                    )
                                                }
                                            >
                                                <option value="pria">
                                                    Pria
                                                </option>
                                                <option value="wanita">
                                                    Wanita
                                                </option>
                                            </select>
                                            {errors.gender && (
                                                <div className="alert alert-danger">
                                                    {errors.gender}
                                                </div>
                                            )}
                                        </div>

                                        <div className="d-flex justify-content-end">
                                            <button
                                                className="btn btn-success me-2"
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
                </div>
            </AdminLayout>
        </>
    );
}
