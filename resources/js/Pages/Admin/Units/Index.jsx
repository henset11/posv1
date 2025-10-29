import { Head, Link, router } from "@inertiajs/react";
import React from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";
import Breadcrumb from "../../../Components/Breadcrumb";
import PageTitle from "../../../Components/PageTitle";
import Pagination from "../../../Components/Pagination";
import hasAnyPermission from "../../../Utils/hasAnyPermission";

export default function UnitIndex({ units }) {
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
                router.delete(`/admin/units/${id}`, {
                    onSuccess: () => {
                        Swal.fire("Dihapus!", "Data telah dihapus.", "success");
                    },
                    onError: () => {
                        Swal.fire("Error!", "Failed to delete unit.", "error");
                    },
                });
            }
        });
    };

    return (
        <>
            <Head>
                <title>Units - EasyPOS</title>
            </Head>
            <AdminLayout>
                <Breadcrumb page="Units" />
                <PageTitle title="Units" icon="bi-rulers" />
                <div className="row mb-3">
                    <div className="col-md-12">
                        <div className="d-flex justify-content-end align-items-center">
                            {hasAnyPermission(["units.create"]) && (
                                <Link
                                    href="/admin/units/create"
                                    className="btn btn-success"
                                >
                                    <i className="bi bi-plus-circle-fill me-2"></i>{" "}
                                    Tambah Unit
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <div className="card shadow-sm border-0 rounded-3">
                            <div className="card-body p-0">
                                <div className="table-responsive p-4">
                                    <table className="table align-middle table-hover">
                                        <thead className="bg-light text-white">
                                            <tr>
                                                <th className="text-center">
                                                    No.
                                                </th>
                                                <th>Nama</th>
                                                <th className="text-center">
                                                    Aksi
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {units.data.length > 0 ? (
                                                units.data.map(
                                                    (unit, index) => (
                                                        <tr
                                                            key={unit.id}
                                                            className="hover-bg-light"
                                                        >
                                                            <td className="text-center">
                                                                {index +
                                                                    1 +
                                                                    (units.current_page -
                                                                        1) *
                                                                        units.per_page}
                                                            </td>
                                                            <td>
                                                                {unit.name ||
                                                                    "Nama tidak tersedia"}
                                                            </td>
                                                            <td className="text-center">
                                                                {hasAnyPermission(
                                                                    [
                                                                        "units.edit",
                                                                    ]
                                                                ) && (
                                                                    <Link
                                                                        href={`/admin/units/${unit.id}/edit`}
                                                                        className="btn btn-outline-primary btn-sm me-2 rounded shadow-sm"
                                                                    >
                                                                        <i className="bi bi-pencil-fill"></i>{" "}
                                                                        Edit
                                                                    </Link>
                                                                )}
                                                                {hasAnyPermission(
                                                                    [
                                                                        "units.delete",
                                                                    ]
                                                                ) && (
                                                                    <button
                                                                        className="btn btn-outline-danger btn-sm rounded shadow-sm"
                                                                        onClick={() =>
                                                                            handleDelete(
                                                                                unit.id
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
                                                        colSpan="3"
                                                        className="text-center"
                                                    >
                                                        Tidak ada unit ditemukan
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                <Pagination links={units.links} />
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
