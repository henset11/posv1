import { Head, Link, router } from "@inertiajs/react";
import React, { useState } from "react";
import Swal from "sweetalert2";
import AdminLayout from "../../../Layouts/AdminLayout";
import Breadcrumb from "../../../Components/Breadcrumb";
import PageTitle from "../../../Components/PageTitle";
import Pagination from "../../../Components/Pagination";
import hasAnyPermission from "../../../Utils/hasAnyPermission";
import { formatRupiah } from "../../../Utils/rupiah";
import Barcode from "react-barcode";

export default function ProductIndex({ products }) {
    const [filterText, setFilterText] = useState("");

    const filteredProducts = products.data.filter((product) =>
        product.name.toLowerCase().includes(filterText.toLowerCase())
    );

    const handleDelte = (id) => {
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
                router.delete(`/admin/products/${id}`, {
                    onSuccess: () => {
                        Swal.fire(
                            "Deleted!",
                            "Product has been deleted.",
                            "success"
                        );
                        window.location.reload();
                    },
                    onError: () => {
                        Swal.fire(
                            "Failed!",
                            "Failed to delete product.",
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
                <title>Products - EasyPOS</title>
            </Head>
            <AdminLayout>
                <Breadcrumb page="Products" />
                <PageTitle title="Products" icon="bi-box-seam-fill" />
                <div className="row mb-3">
                    <div className="col-md-12">
                        <div className="d-flex justify-content-between align-items-center">
                            <input
                                className="form-control me-2 w-25"
                                type="text"
                                placeholder="Cari berdasarkan nama"
                                value={filterText}
                                onChange={(e) => setFilterText(e.target.value)}
                            />
                            {hasAnyPermission(["products.create"]) && (
                                <Link
                                    className="btn btn-success"
                                    href="/admin/products/create"
                                >
                                    <i className="bi bi-plus-circle-fill me-2"></i>{" "}
                                    Tambah Produk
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
                                                <th>Image</th>
                                                <th>Name</th>
                                                <th>Barcode</th>
                                                <th>Category</th>
                                                <th>Price</th>
                                                <th>Stock</th>
                                                <th className="text-center">
                                                    Aksi
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredProducts.length > 0 ? (
                                                filteredProducts.map(
                                                    (product, index) => (
                                                        <tr key={product.id}>
                                                            <td className="text-center">
                                                                {index +
                                                                    1 +
                                                                    (products.current_page -
                                                                        1) *
                                                                        products.per_page}
                                                            </td>
                                                            <td>
                                                                <img
                                                                    src={
                                                                        product.image
                                                                    }
                                                                    alt={
                                                                        product.name
                                                                    }
                                                                    width="50"
                                                                />
                                                            </td>
                                                            <td>
                                                                {product.name ||
                                                                    "Nama tidak tersedia"}
                                                            </td>
                                                            <td>
                                                                <Barcode
                                                                    value={
                                                                        product.barcode
                                                                    }
                                                                    width={1}
                                                                    height={30}
                                                                    fontSize={
                                                                        12
                                                                    }
                                                                    displayValue={
                                                                        false
                                                                    }
                                                                />
                                                            </td>
                                                            <td>
                                                                {product
                                                                    .category
                                                                    .name ||
                                                                    "Tidak ada kategori"}
                                                            </td>
                                                            <td>
                                                                {formatRupiah(
                                                                    product.selling_price
                                                                )}
                                                            </td>
                                                            <td>
                                                                {product.stock_total
                                                                    ? product
                                                                          .stock_total
                                                                          .total_stock
                                                                    : 0}
                                                            </td>
                                                            <td className="text-center">
                                                                {hasAnyPermission(
                                                                    [
                                                                        "products.edit",
                                                                    ]
                                                                ) && (
                                                                    <Link
                                                                        className="btn btn-outline-primary btn-sm me-2 rounded"
                                                                        href={`/admin/products/${product.id}/edit`}
                                                                        aria-label={`Edit product: ${product.name}`}
                                                                    >
                                                                        <i className="bi bi-pencil-fill"></i>{" "}
                                                                        Edit
                                                                    </Link>
                                                                )}
                                                                {hasAnyPermission(
                                                                    [
                                                                        "products.delete",
                                                                    ]
                                                                ) && (
                                                                    <button
                                                                        className="btn btn-outline-danger btn-sm me-2 rounded"
                                                                        onClick={() =>
                                                                            handleDelte(
                                                                                product.id
                                                                            )
                                                                        }
                                                                        aria-label={`Delete product: ${product.name}`}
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
                                                        colSpan="8"
                                                        className="text-center"
                                                    >
                                                        Tidak ada produk
                                                        ditemukan
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                <Pagination links={products.links} />
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
