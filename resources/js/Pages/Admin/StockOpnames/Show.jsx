import { Head, Link } from "@inertiajs/react";
import React, { useState } from "react";
import AdminLayout from "../../../Layouts/AdminLayout";
import Breadcrumb from "../../../Components/Breadcrumb";
import PageTitle from "../../../Components/PageTitle";

export default function StockOpnameShow({ stockOpname }) {
    const [filterText, setFilterText] = useState("");

    const filteredDetails = stockOpname.details.filter((detail) => {
        const productName = detail.product
            ? detail.product.name.toLowerCase()
            : "";
        const quantity = detail.physical_quantity
            ? String(detail.physical_quantity)
            : "";

        return (
            productName.includes(filterText.toLowerCase()) ||
            quantity.includes(filterText)
        );
    });

    return (
        <div className="container mt-4">
            <Head>
                <title>Detail Stock Opname - EasyPOS</title>
            </Head>
            <AdminLayout>
                <Breadcrumb page="Detail Stock Opname">
                    <li className="breadcrumb-item">
                        <Link href="/admin/stock-opnames">Stock Opnames</Link>
                    </li>
                </Breadcrumb>
                <PageTitle title="Detail Stock Opname" icon="bi-clipboard" />

                <div className="row mb-3">
                    <div className="col-md-12">
                        <div className="d-flex justify-content-between align-items-center">
                            <input
                                className="form-control me-2 w-25"
                                type="text"
                                placeholder="Search by Product Name or Quantity"
                                value={filterText}
                                onChange={(e) => setFilterText(e.target.value)}
                            />
                            <div className="d-flex align-items-center justify-content-end gap-2">
                                <a
                                    href={`/admin/stock-opnames/${stockOpname.id}/export`}
                                    className="btn btn-secondary"
                                >
                                    <i className="bi bi-file-earmark-excel-fill me-2"></i>{" "}
                                    Export to Excel
                                </a>
                                <Link
                                    href="/admin/stock-opnames"
                                    className="btn btn-primary"
                                >
                                    Back to Stock Opnames
                                </Link>
                            </div>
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
                                                <th>Product Name</th>
                                                <th>Physical Quantity</th>
                                                <th>System Quantity</th>
                                                <th>Quantity Difference</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredDetails.length > 0 ? (
                                                filteredDetails.map(
                                                    (detail, index) => {
                                                        const isNegativeDifference =
                                                            detail.quantity_difference <
                                                            0;
                                                        const isPositiveDifference =
                                                            detail.quantity_difference >
                                                            0;
                                                        return (
                                                            <tr
                                                                key={detail.id}
                                                                className={
                                                                    isNegativeDifference
                                                                        ? "table-danger"
                                                                        : isPositiveDifference
                                                                        ? "table-success"
                                                                        : ""
                                                                }
                                                            >
                                                                <td className="text-center">
                                                                    {index + 1}
                                                                </td>
                                                                <td>
                                                                    {detail.product
                                                                        ? detail
                                                                              .product
                                                                              .name
                                                                        : "No product"}
                                                                </td>
                                                                <td>
                                                                    {detail.physical_quantity ||
                                                                        0}
                                                                </td>
                                                                <td>
                                                                    {detail.stock_total
                                                                        ? detail
                                                                              .stock_total
                                                                              .total_stock
                                                                        : 0}
                                                                </td>
                                                                <td>
                                                                    {detail.quantity_difference ||
                                                                        0}
                                                                </td>
                                                            </tr>
                                                        );
                                                    }
                                                )
                                            ) : (
                                                <tr>
                                                    <td
                                                        colSpan="5"
                                                        className="text-center"
                                                    >
                                                        No detail found
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </div>
    );
}
