import { Head, Link, router, usePage } from "@inertiajs/react";
import React, { useState } from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";
import Breadcrumb from "../../../Components/Breadcrumb";
import PageTitle from "../../../Components/PageTitle";
import hasAnyPermission from "../../../Utils/hasAnyPermission";
import Pagination from "../../../Components/Pagination";

export default function CustomerIndex() {
    const { customers } = usePage().props;
    const [filterText, setFilterText] = useState("");

    const filteredCustomers = customers.data.filter(
        (customer) =>
            (customer.name &&
                customer.name
                    .toLowerCase()
                    .includes(filterText.toLowerCase())) ||
            (customer.phone &&
                customer.phone
                    .toLowerCase()
                    .includes(filterText.toLowerCase())) ||
            (customer.email &&
                customer.email.toLowerCase().includes(filterText.toLowerCase()))
    );

    const handleDelete = (id) => {
        Swal.fire({
            title: "Apakah Anda yakin?",
            text: "Data ini akan dihapus secara permanen!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Ya, hapus!",
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(`/admin/customers/${id}`, {
                    onSuccess: () => {
                        Swal.fire("Dihapus!", "Data telah dihapus.", "success");
                        window.location.reload();
                    },
                    onError: () => {
                        Swal.fire(
                            "Failed!",
                            "Failed to delete customer.",
                            "error"
                        );
                    },
                });
            }
        });
    };

    return (
        <>
            <Head>
                <title>Customers - EasyPOS</title>
            </Head>
            <AdminLayout>
                <Breadcrumb page="Customers" />
                <PageTitle title="Customers" icon="bi-person" />
                <div className="row mb-3">
                    <div className="col-md-12">
                        <div className="d-flex justify-content-between align-items-center">
                            <input
                                className="form-control me-2 w-25"
                                type="text"
                                placeholder="Search by Name, Email, or Phone"
                                value={filterText}
                                onChange={(e) => setFilterText(e.target.value)}
                            />
                            {hasAnyPermission(["customers.create"]) && (
                                <Link
                                    className="btn btn-success"
                                    href="/admin/customers/create"
                                >
                                    <i className="bi bi-plus-circle-fill me-2"></i>{" "}
                                    Tambah Customer
                                </Link>
                            )}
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
                                                <th className="text-center">
                                                    No.
                                                </th>
                                                <th>Name</th>
                                                <th>Phone</th>
                                                <th>Address</th>
                                                <th>Gender</th>
                                                <th className="text-center">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredCustomers.length > 0 ? (
                                                filteredCustomers.map(
                                                    (customer, index) => (
                                                        <tr key={customer.id}>
                                                            <td className="text-center">
                                                                {index +
                                                                    1 +
                                                                    (customers.current_page -
                                                                        1) *
                                                                        customers.per_page}
                                                            </td>
                                                            <td>
                                                                {customer.name ||
                                                                    "No name avaliable"}
                                                            </td>
                                                            <td>
                                                                {customer.phone ||
                                                                    "No phone avaliable"}
                                                            </td>
                                                            <td>
                                                                {customer.address ||
                                                                    "No address avaliable"}
                                                            </td>
                                                            <td>
                                                                <span
                                                                    className={`badge ${
                                                                        customer.gender ===
                                                                        "pria"
                                                                            ? "bg-primary"
                                                                            : customer.gender ===
                                                                              "wanita"
                                                                            ? "bg-danger"
                                                                            : "bg-secondary"
                                                                    }`}
                                                                >
                                                                    {customer.gender &&
                                                                    typeof customer.gender ===
                                                                        "string"
                                                                        ? customer.gender
                                                                              .charAt(
                                                                                  0
                                                                              )
                                                                              .toUpperCase() +
                                                                          customer.gender.slice(
                                                                              1
                                                                          )
                                                                        : "N/A"}
                                                                </span>
                                                            </td>
                                                            <td className="text-center">
                                                                {hasAnyPermission(
                                                                    [
                                                                        "customers.edit",
                                                                    ]
                                                                ) && (
                                                                    <Link
                                                                        className="btn btn-outline-primary btn-sm me-2 rounded"
                                                                        href={`/admin/customers/${customer.id}/edit`}
                                                                    >
                                                                        <i className="bi bi-pencil-fill"></i>{" "}
                                                                        Edit
                                                                    </Link>
                                                                )}
                                                                {hasAnyPermission(
                                                                    [
                                                                        "customers.delete",
                                                                    ]
                                                                ) && (
                                                                    <button
                                                                        className="btn btn-outline-danger btn-sm rounded"
                                                                        onClick={() =>
                                                                            handleDelete(
                                                                                customer.id
                                                                            )
                                                                        }
                                                                    >
                                                                        <i className="bi bi-trash-fill"></i>{" "}
                                                                        Delete
                                                                    </button>
                                                                )}
                                                            </td>
                                                        </tr>
                                                    )
                                                )
                                            ) : (
                                                <tr>
                                                    <td
                                                        colSpan="6"
                                                        className="text-center"
                                                    >
                                                        No customers found
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                <Pagination links={customers.links} />
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
