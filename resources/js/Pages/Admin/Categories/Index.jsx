import { Head, Link, router } from "@inertiajs/react";
import React, { useState } from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";
import Breadcrumb from "../../../Components/Breadcrumb";
import PageTitle from "../../../Components/PageTitle";
import hasAnyPermission from "../../../Utils/hasAnyPermission";
import Pagination from "../../../Components/Pagination";

export default function CategoryIndex({ categories }) {
    const [filterText, setFilterText] = useState("");

    const filteredCategories = categories.data.filter((category) =>
        category.name.toLowerCase().includes(filterText.toLowerCase())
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
                router.delete(`/admin/categories/${id}`, {
                    onSuccess: () => {
                        Swal.fire("Dihapus!", "Data telah dihapus.", "success");
                    },
                    onError: () => {
                        Swal.fire(
                            "Error!",
                            "Failed to delete category.",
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
                <title>Kategori - EasyPOS</title>
            </Head>
            <AdminLayout>
                <Breadcrumb page="Kategori" />
                <PageTitle title="Kategori" icon="bi-list" />
                <div className="row mb-3">
                    <div className="col-md-12">
                        <div className="d-flex justify-content-between align-items-center">
                            <input
                                className="form-control me-2 w-25"
                                type="text"
                                placeholder="Cari Kategori"
                                value={filterText}
                                onChange={(e) => setFilterText(e.target.value)}
                            />
                            {hasAnyPermission(["categories.create"]) && (
                                <Link
                                    className="btn btn-success"
                                    href="/admin/categories/create"
                                >
                                    <i className="bi bi-plus-circle-fill me-2"></i>{" "}
                                    Tambah Kategori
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
                                                <th>Nama</th>
                                                <th>Deskripsi</th>
                                                <th className="text-center">
                                                    Aksi
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredCategories.length > 0 ? (
                                                filteredCategories.map(
                                                    (category, index) => (
                                                        <tr key={category.id}>
                                                            <td className="text-center">
                                                                {index +
                                                                    1 +
                                                                    (categories.current_page -
                                                                        1) *
                                                                        categories.per_page}
                                                            </td>
                                                            <td>
                                                                {category.name}
                                                            </td>
                                                            <td>
                                                                {
                                                                    category.description
                                                                }
                                                            </td>
                                                            <td className="text-center">
                                                                {hasAnyPermission(
                                                                    [
                                                                        "categories.edit",
                                                                    ]
                                                                ) && (
                                                                    <Link
                                                                        className="btn btn-outline-primary btn-sm me-2 rounded"
                                                                        href={`/admin/categories/${category.id}/edit`}
                                                                    >
                                                                        <i className="bi bi-pencil-fill"></i>{" "}
                                                                        Edit
                                                                    </Link>
                                                                )}
                                                                {hasAnyPermission(
                                                                    [
                                                                        "categories.delete",
                                                                    ]
                                                                ) && (
                                                                    <button
                                                                        className="btn btn-outline-danger btn-sm rounded me-2"
                                                                        onClick={() =>
                                                                            handleDelete(
                                                                                category.id
                                                                            )
                                                                        }
                                                                    >
                                                                        <i className="bi bi-trash-fill"></i>{" "}
                                                                        Hapus
                                                                    </button>
                                                                )}
                                                            </td>
                                                        </tr>
                                                    )
                                                )
                                            ) : (
                                                <tr>
                                                    <td
                                                        colSpan="4"
                                                        className="text-center"
                                                    >
                                                        Tidak ada kategori
                                                        ditemukan
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                <Pagination links={categories.links} />
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
