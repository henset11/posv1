import { Head, useForm } from "@inertiajs/react";
import React from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";

export default function UnitCreate() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        post("/admin/units", {
            onSuccess: () => {
                Swal.fire({
                    title: "Success!",
                    text: "Unit berhasil dibuat.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
                reset();
            },
        });
    };

    return (
        <>
            <Head>
                <title>Create Unit - EasyPOS</title>
            </Head>
            <AdminLayout>
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-md-8 col-lg-6">
                            <div className="card border rounded shadow border-top-success">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <button
                                        className="btn btn-sm btn-secondary"
                                        onClick={() => window.history.back()}
                                    >
                                        <i className="bi bi-arrow-left"></i>{" "}
                                        Back
                                    </button>
                                    <span className="fw-bold">
                                        <i className="bi bi-tag-plus-fill"></i>{" "}
                                        Tambah Unit Baru
                                    </span>
                                </div>
                                <div className="card-body">
                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Unit Name
                                            </label>
                                            <input
                                                className={`form-control ${
                                                    errors.name
                                                        ? "is-invalid"
                                                        : ""
                                                }`}
                                                type="text"
                                                name="name"
                                                placeholder="Enter Unit Name"
                                                value={data.name}
                                                onChange={(e) =>
                                                    setData(
                                                        "name",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.name && (
                                                <div className="alert alert-danger mt-2">
                                                    {errors.name}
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
