import { Head, useForm, usePage } from "@inertiajs/react";
import React, { useState } from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";

export default function UserEdit() {
    const { errors, roles, user } = usePage().props;

    const { showPassword, setShowPassword } = useState(false);
    const { showPasswordConfirmation, setShowPasswordConfirmation } = useState(false);

    const { data, setData, put, processing, reset } = useForm({
        name: user.name || '',
        email: user.email || '',
        password: '',
        password_confirmation: '',
        roles: user.roles.length > 0 ? user.roles[0].name : "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = { ...data };
        if (!payload.password) {
            delete payload.password;
            delete payload.password_confirmation;
        }

        put(`/admin/users/${user.id}`, {
            data: payload,
            onSuccess: () => {
                Swal.fire({
                    title: "Success!",
                    text: "User berhasil diperbarui.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            },
            onError: () => {
                Swal.fire({
                    title: "Failed!",
                    text: "Terjadi error saat memperbarui user.",
                    icon: "error",
                    showConfirmButton: true,
                });
            },
        });
    };

    return (
        <>
            <Head>
                <title>Edit User - EasyPOS</title>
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
                                        <i className="bi bi-people"></i> Edit User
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
                                                    onChange={ (e) => setData("password", e.target.password) }
                                                    placeholder="Enter Password (leave blank ti keep current password)"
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
                                                    type={ setShowPasswordConfirmation ? "text" : "password" }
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
                                                    <div className="form-check form-check-inline" key={ role.id }>
                                                        <input
                                                            className="form-check-input"
                                                            type="radio"
                                                            name="roles"
                                                            value={ role.name }
                                                            id={ `role-${role.id}` }
                                                            checked={ data.roles === role.name }
                                                            onChange={ (e) => setData("roles", e.target.value) }
                                                        />
                                                        <label className="form-check-label" htmlFor={ `role-${role.id}` }>
                                                            { role.name }
                                                        </label>
                                                    </div>
                                                )) }
                                            </div>
                                            { errors.roles && (
                                                <div className="alert alert-danger mt-2">{ errors.roles }</div>
                                            ) }
                                        </div>

                                        <div className="d-flex justify-content-end">
                                            <button
                                                className="btn btn-success me-2"
                                                type="submit"
                                                disabled={ processing }
                                            >
                                                { processing ? (
                                                    <>
                                                        <div className="spinner-border spinner-border-sm text-light me-2" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </div>
                                                        Updating...
                                                    </>
                                                ) : (
                                                    <>
                                                        <i className="bi bi-save"></i> Update
                                                    </>
                                                ) }
                                            </button>
                                            <button
                                                className="btn btn-warning"
                                                type="button"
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
