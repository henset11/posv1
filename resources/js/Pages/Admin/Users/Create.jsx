import { Head, useForm, usePage } from "@inertiajs/react";
import React, { useState } from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";

export default function UserCreate() {
    const { errors, roles } = usePage().props;

    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);

    const { data, setData, post, processing, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
        roles: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/admin/users", {
            onSuccess: () => {
                Swal.fire({
                    title: "Success!",
                    text: "User berhasil dibuat.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            },
            onError: () => {
                Swal.fire({
                    title: "Failed!",
                    text: "Terjadi error saat membuat user.",
                    icon: "error",
                    showConfirmButton: true,
                });
            },
        });
    };

    return (
        <>
            <Head>
                <title>Create User - EasyPOS</title>
            </Head>
            <AdminLayout>
                <div className="container mt-4">
                    <div className="row justify-content-center">
                        <div className="col-md-8 col-lg-6">
                            <div className="card border-0 rounded shadow-sm border-top-success">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <button
                                        onClick={ () => window.history.back() }
                                        className="btn btn-sm btn-secondary"
                                    >
                                        <i className="bi bi-arrow-left"></i> Back
                                    </button>
                                    <strong>
                                        <i className="bi bi-peopple"></i> Tambah User Baru
                                    </strong>
                                </div>
                                <div className="card-body">
                                    <form onSubmit={ handleSubmit }>
                                        <div className="mb-3">
                                            <label className="form-label fw-bold">Full Name</label>
                                            <input
                                                className={ `form-control ${errors.name ? 'is-invalid' : ''}` }
                                                type="text"
                                                value={ data.name }
                                                onChange={ (e) => setData("name", e.target.value) }
                                                placeholder="Enter Full Name"
                                            />
                                            { errors.name && (
                                                <div className="alert alert-danger mt-2">{ errors.name }</div>
                                            ) }
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label fw-bold">Email Address</label>
                                            <input
                                                className={ `form-control ${errors.email ? 'is-invalid' : ''}` }
                                                type="email"
                                                value={ data.email }
                                                onChange={ (e) => setData("email", e.target.value) }
                                                placeholder="Enter Email Address"
                                            />
                                            { errors.email && (
                                                <div className="alert alert-danger mt-2">{ errors.email }</div>
                                            ) }
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label fw-bold">Password</label>
                                            <div className="input-group">
                                                <input
                                                    className={ `form-control ${errors.password ? 'is-invalid' : ''}` }
                                                    type={ showPassword ? "text" : "password" }
                                                    value={ data.password }
                                                    onChange={ (e) => setData("password", e.target.value) }
                                                    placeholder="Enter Password"
                                                />
                                                <span
                                                    className="input-group-text"
                                                    onClick={ () => setShowPassword(!showPassword) }
                                                    style={ { cursor: "pointer" } }
                                                >
                                                    <i className={ showPassword ? "bi bi-eye-slash" : "bi bi-eye" }></i>
                                                </span>
                                            </div>
                                            { errors.password && (
                                                <div className="alert alert-danger mt-2">{ errors.password }</div>
                                            ) }
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label fw-bold">Password Confirmation</label>
                                            <div className="input-group">
                                                <input
                                                    className={ `form-control ${errors.password_confirmation ? 'is-invalid' : ''}` }
                                                    type={ showPasswordConfirmation ? "text" : "password" }
                                                    value={ data.password_confirmation }
                                                    onChange={ (e) => setData("password_confirmation", e.target.value) }
                                                    placeholder="Confirm Password"
                                                />
                                                <span
                                                    className="input-group-text"
                                                    onClick={ () => setShowPasswordConfirmation(!showPasswordConfirmation) }
                                                    style={ { cursor: "pointer" } }
                                                >
                                                    <i className={ showPasswordConfirmation ? "bi bi-eye-slash" : "bi bi-eye" }></i>
                                                </span>
                                            </div>
                                            { errors.password_confirmation && (
                                                <div className="alert alert-danger mt-2">{ errors.password_confirmation }</div>
                                            ) }
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label fw-bold">Roles</label>
                                            <div className="mt-2">
                                                { roles.map((role) => (
                                                    <div
                                                        key={ role.id }
                                                        className="form-check form-check-inline">
                                                        <input
                                                            className="form-check-input"
                                                            type="radio"
                                                            name="roles"
                                                            value={ role.name }
                                                            id={ `role-${role.id}` }
                                                            checked={ data.roles === role.name }
                                                            onChange={ (e) => setData("roles", e.target.value) }
                                                        />
                                                        <label className="form-check-label" htmlFor={ `role-${role.id}` }>{ role.name }</label>
                                                    </div>
                                                )) }
                                            </div>
                                            { errors.roles && (
                                                <div className="alert alert-danger mt-2">{ errors.roles }</div>
                                            ) }
                                        </div>
                                        <div className="d-flex justify-content-end">
                                            <button
                                                type="submit"
                                                className="btn btn-success me-2"
                                                disabled={ processing }>
                                                { processing ? (
                                                    <>
                                                        <div role="status" className="spinner-border spinner-border-sm text-light me-2">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </div>
                                                        Saving...
                                                    </>
                                                ) : (
                                                    <>
                                                        <i className="bi bi-save"></i> Save
                                                    </>
                                                ) }
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-warning"
                                                onClick={ () => reset() }
                                            >
                                                <i className="bi bi-arrow-counterclockwise"></i> Reset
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
