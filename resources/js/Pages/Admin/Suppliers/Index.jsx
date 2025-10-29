import { Head, Link, router, usePage } from "@inertiajs/react";
import React, { useState } from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";
import Breadcrumb from "../../../Components/Breadcrumb";
import PageTitle from "../../../Components/PageTitle";
import hasAnyPermission from "../../../Utils/hasAnyPermission";
import Pagination from "../../../Components/Pagination";

export default function SupplierIndex() {
    const { suppliers } = usePage().props;
    const [filterText, setFilterText] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    const filteredSuppliers = suppliers.data.filter((supplier) => (
        supplier.name.toLowerCase().includes(filterText.toLowerCase()) ||
        supplier.phone.toLowerCase().includes(filterText.toLowerCase())) &&
        (statusFilter ? supplier.status === statusFilter : true)
    );

    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(`/admin/suppliers/${id}`, {
                    onSuccess: () => {
                        Swal.fire("Deleted!", "Supplier has been deleted.", "success");
                        window.location.reload();
                    },
                    onError: () => {
                        Swal.fire("Failed!", "Failed to delete supplier.", "error");
                    },
                });
            }
        });
    };

    return (
        <>
            <Head>
                <title>Suppliers - EasyPOS</title>
            </Head>
            <AdminLayout>
                <Breadcrumb page="Suppliers" />
                <PageTitle title="Suppliers" icon="bi-truck" />
                <div className="row mb-3">
                    <div className="col-md-12">
                        <div className="d-flex justify-content-between align-items-center">
                            <input
                                className="form-control me-2 w-25"
                                type="text"
                                placeholder="Search by Name or Phone"
                                value={ filterText }
                                onChange={ (e) => setFilterText(e.target.value) }
                            />

                            { hasAnyPermission(["suppliers.create"]) && (
                                <Link
                                    className="btn btn-success"
                                    href="/admin/suppliers/create"
                                >
                                    <i className="bi bi-plus-circle-fill me-2"></i> Tambah Supplier
                                </Link>
                            ) }
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                            <select
                                className="form-select w-25"
                                value={ statusFilter }
                                onChange={ (e) => setStatusFilter(e.target.value) }
                            >
                                <option value="">All</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <div className="card border rounded">
                            <div className="card-body p-0">
                                <div className="table-responsive p-4">
                                    <table className="table align-middle table-hover">
                                        <thead className="bg-light text-white">
                                            <tr>
                                                <th className="text-center">No.</th>
                                                <th>Name</th>
                                                <th>Phone</th>
                                                <th>Address</th>
                                                <th>Status</th>
                                                <th className="text-center">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            { filteredSuppliers.length > 0 ? (
                                                filteredSuppliers.map((supplier, index) => (
                                                    <tr key={ supplier.id }>
                                                        <td className="text-center">{ index + 1 + (suppliers.current_page - 1) * suppliers.per_page }</td>
                                                        <td>{ supplier.name || "No name available" }</td>
                                                        <td>{ supplier.phone || "No phone available" }</td>
                                                        <td>{ supplier.address || "No address available" }</td>
                                                        <td>
                                                            <span className={ `badge ${supplier.status === "active" ? "bg-success" : "bg-secondary"}` }>
                                                                { supplier.status.charAt(0).toUpperCase() + supplier.status.slice(1) }
                                                            </span>
                                                        </td>
                                                        <td className="text-center">
                                                            { hasAnyPermission(["suppliers.edit"]) && (
                                                                <Link
                                                                    className="btn btn-outline-primary btn-sm me-2 rounded"
                                                                    href={ `/admin/suppliers/${supplier.id}/edit` }
                                                                >
                                                                    <i className="bi bi-pencil-fill"></i> Edit
                                                                </Link>
                                                            ) }
                                                            { hasAnyPermission(["suppliers.delete"]) && (
                                                                <button
                                                                    className="btn btn-outline-danger btn-sm rounded"
                                                                    onClick={ () => handleDelete(supplier.id) }
                                                                >
                                                                    <i className="bi bi-trash-fill"></i> Delete
                                                                </button>
                                                            ) }
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="6" className="text-center">No suppliers found.</td>
                                                </tr>
                                            ) }
                                        </tbody>
                                    </table>
                                </div>
                                <Pagination links={ suppliers.links } />
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
