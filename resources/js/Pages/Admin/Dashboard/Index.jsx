import { Head, usePage } from "@inertiajs/react";
import React from "react";
import AdminLayout from "../../../Layouts/AdminLayout";
import hasAnyPermission from "../../../Utils/hasAnyPermission";
import StatCard from "../../../Components/StatCard";
import { formatRupiah } from "../../../Utils/rupiah";
import ChartCard from "../../../Components/ChartCard";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

const CARD_COLORS = ["#4CAF50", "#2196F3", "#FF9800", "#9C27B0", "#FF5722"];
const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#FF6384",
    "#36A2EB",
    "#9966FF",
    "#C9CBCF",
];

const TITLES = {
    totalSales: "Total Penjualan",
    totalTransactions: "Total Transaksi",
    totalCustomers: "Total Customer",
    totalProducts: "Total Produk di Stok",
    totalSuppliers: "Total Supplier",
};

const ICONS = {
    totalSales: "bi bi-cash-stack",
    totalTransactions: "bi bi-receipt",
    totalCustomers: "bi bi-people-fill",
    totalProducts: "bi bi-box-seam",
    totalSuppliers: "bi bi-truck",
};

const isEmpty = (data) =>
    !data ||
    (Array.isArray(data) ? data.length === 0 : Object.keys(data).length === 0);

const STAT_PERMISSION_MAP = {
    totalSales: "dashboard.view_sales",
    totalTransactions: "dashboard.view_transactions",
    totalCustomers: "dashboard.view_customers",
    totalProducts: "dashboard.view_products",
    totalSuppliers: "dashboard.view_supplier",
};

export default function Dashboard() {
    const { stats, transactionData, salesData, productsData, categoryData } =
        usePage().props;

    const transactionStatusData = Object.entries(transactionData || {}).map(
        ([name, value]) => ({ name, value })
    );

    return (
        <>
            <Head>
                <title>Dashboard - EasyPOS</title>
            </Head>

            <AdminLayout>
                <div className="container-fluid">
                    <h1 className="mb-4 h3">Dashboard</h1>

                    <div className="row g-3">
                        {Object.keys(stats).map((key, i) => {
                            const permissions = STAT_PERMISSION_MAP[key];
                            if (!permissions) return null;

                            return (
                                hasAnyPermission([permissions]) && (
                                    <StatCard
                                        key={key}
                                        color={
                                            CARD_COLORS[i % CARD_COLORS.length]
                                        }
                                        icon={
                                            ICONS[key] ||
                                            "bi bi-plus-circle-fill"
                                        }
                                        title={TITLES[key] || key}
                                        value={
                                            key === "totalSales"
                                                ? formatRupiah(stats[key])
                                                : stats[key]
                                        }
                                    />
                                )
                            );
                        })}
                    </div>

                    {isEmpty(transactionData) && (
                        <div className="alert alert-warning my-4">
                            Data transaksi kosong. Tambahkan data terlebih
                            dahulu.
                        </div>
                    )}

                    <div className="row g-4 my-4">
                        {hasAnyPermission(["dashboard.view_transactions"]) && (
                            <div className="col-md-6">
                                <ChartCard
                                    title="Status Transaksi"
                                    emptyMessage="Data transaksi tidak tersedia"
                                >
                                    {!isEmpty(transactionStatusData) && (
                                        <ResponsiveContainer
                                            width="100%"
                                            height={300}
                                        >
                                            <PieChart>
                                                <Pie
                                                    data={transactionStatusData}
                                                    dataKey="value"
                                                    nameKey="name"
                                                    cx="50%"
                                                    cy="50%"
                                                    outerRadius={100}
                                                    label
                                                >
                                                    {transactionStatusData.map(
                                                        (_, idx) => (
                                                            <Cell
                                                                key={idx}
                                                                fill={
                                                                    COLORS[
                                                                        idx %
                                                                            COLORS.length
                                                                    ]
                                                                }
                                                            />
                                                        )
                                                    )}
                                                </Pie>
                                                <Tooltip />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    )}
                                </ChartCard>
                            </div>
                        )}

                        {hasAnyPermission(["dashboard.view_sales"]) && (
                            <div className="col-md-6">
                                <ChartCard
                                    title="Penjualan dari Waktu ke Waktu"
                                    emptyMessage="Data penjualan tidak tersedia"
                                >
                                    {!isEmpty(salesData) && (
                                        <ResponsiveContainer
                                            width="100%"
                                            height={300}
                                        >
                                            <LineChart data={salesData}>
                                                <CartesianGrid strokeDasharray="3 3" />
                                                <XAxis dataKey="date" />
                                                <YAxis
                                                    tickFormatter={(value) =>
                                                        formatRupiah(value)
                                                    }
                                                />
                                                <Tooltip
                                                    formatter={(value) =>
                                                        formatRupiah(value)
                                                    }
                                                />
                                                <Line
                                                    type="monotone"
                                                    dataKey="total"
                                                    stroke="#8884d8"
                                                    activeDot={{ r: 8 }}
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    )}
                                </ChartCard>
                            </div>
                        )}
                    </div>

                    <div className="row g-4 my-4">
                        {hasAnyPermission(["dashboard.view_products"]) && (
                            <div className="col-md-6">
                                <ChartCard
                                    title="Produk Terlaris"
                                    emptyMessage="Data produk terlaris tidak tersedia"
                                >
                                    {!isEmpty(productsData) && (
                                        <ResponsiveContainer
                                            width="100%"
                                            height={300}
                                        >
                                            <BarChart data={productsData}>
                                                <CartesianGrid strokeDasharray="3 3" />
                                                <XAxis dataKey="name" />
                                                <YAxis />
                                                <Tooltip />
                                                <Bar
                                                    dataKey="total_quantity"
                                                    fill="#FF8042"
                                                />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    )}
                                </ChartCard>
                            </div>
                        )}

                        {hasAnyPermission(["dashboard.view_products"]) && (
                            <div className="col-md-6">
                                <ChartCard
                                    title="Stok Produk per Kategori"
                                    emptyMessage="Data kategori tidak tersedia"
                                >
                                    {!isEmpty(categoryData) && (
                                        <ResponsiveContainer
                                            width="100%"
                                            height={300}
                                        >
                                            <BarChart data={categoryData}>
                                                <CartesianGrid strokeDasharray="3 3" />
                                                <XAxis dataKey="category" />
                                                <YAxis />
                                                <Tooltip />
                                                <Bar
                                                    dataKey="total_stock"
                                                    fill="#00C49F"
                                                />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    )}
                                </ChartCard>
                            </div>
                        )}
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
