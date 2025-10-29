import { Head, useForm, usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import AdminLayout from "../../../Layouts/AdminLayout";
import Swal from "sweetalert2";

export default function SupplierEdit() {
    const { errors, supplier, provinces } = usePage().props;

    const { data, setData, put, processing, reset } = useForm({
        name: supplier.name || "",
        address: supplier.address || "",
        phone: supplier.phone || "",
        description: supplier.description || "",
        status: supplier.status || "active",
        province_id: supplier.province_id || "",
        city_id: supplier.city_id || "",
    });

    const [cities, setCities] = useState([]);
    const [loadingCities, setLoadingCities] = useState(false);

    const handleProvinceChange = async (e) => {
        const provinceId = e.target.value;
        setData("province_id", provinceId);

        if (provinceId) {
            setLoadingCities(true);
            try {
                const response = await fetch(`/admin/get-cities/${provinceId}`);
                const citiesData = await response.json();
                setCities(citiesData);
            } catch (error) {
                console.error("Error fetching cities:", error);
            } finally {
                setLoadingCities(false);
            }
        } else {
            setCities([]);
        }
    };

    useEffect(() => {
        if (data.province_id) {
            handleProvinceChange({ target: { value: data.province_id } });
        }
    }, [data.province_id]);

    const handleSubmit = (e) => {
        e.preventDefault();

        put(`/admin/suppliers/${supplier.id}`, {
            onSuccess: () => {
                Swal.fire({
                    title: "Success!",
                    text: "Supplier berhasil diperbarui.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            },
        });
    };

    const handleBack = () => {
        window.history.back();
    };

    return (
        <>
            <Head>
                <title>Edit Supplier - EasyPOS</title>
            </Head>
            <AdminLayout>
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-md-8 col-lg-6 col-12">
                            <div className="card border rounded shadow border-top-success">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <button
                                        className="btn btn-sm btn-secondary"
                                        onClick={handleBack}
                                    >
                                        <i className="bi bi-arrow-left"></i>{" "}
                                        Back
                                    </button>
                                    <span className="fw-bold">
                                        <i className="bi bi-truck"></i> Edit
                                        Supplier
                                    </span>
                                </div>
                                <div className="card-body">
                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Supplier Name
                                            </label>
                                            <input
                                                className={`form-control ${
                                                    errors.name
                                                        ? "is-invalid"
                                                        : ""
                                                }`}
                                                type="text"
                                                placeholder="Enter Supplier Name"
                                                value={data.name}
                                                onChange={(e) =>
                                                    setData(
                                                        "name",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.name && (
                                                <div className="alert alert-danger">
                                                    {errors.name}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Phone Number
                                            </label>
                                            <input
                                                className={`form-control ${
                                                    errors.phone
                                                        ? "is-invalid"
                                                        : ""
                                                }`}
                                                type="text"
                                                placeholder="Enter Phone Number"
                                                value={data.phone}
                                                onChange={(e) =>
                                                    setData(
                                                        "phone",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.phone && (
                                                <div className="alert alert-danger">
                                                    {errors.phone}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Address
                                            </label>
                                            <input
                                                className={`form-control ${
                                                    errors.address
                                                        ? "is-invalid"
                                                        : ""
                                                }`}
                                                type="text"
                                                placeholder="Enter Address"
                                                value={data.address}
                                                onChange={(e) =>
                                                    setData(
                                                        "address",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.address && (
                                                <div className="alert alert-danger">
                                                    {errors.address}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Description
                                            </label>
                                            <textarea
                                                className="form-control"
                                                placeholder="Enter Description (Optional)"
                                                value={data.description}
                                                onChange={(e) =>
                                                    setData(
                                                        "description",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.description && (
                                                <div className="alert alert-danger">
                                                    {errors.description}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Province
                                            </label>
                                            <select
                                                className="form-select"
                                                name="province_id"
                                                value={data.province_id}
                                                onChange={handleProvinceChange}
                                            >
                                                <option value="">
                                                    Select Province
                                                </option>
                                                {provinces.map((province) => (
                                                    <option
                                                        key={province.id}
                                                        value={province.id}
                                                    >
                                                        {province.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.province_id && (
                                                <div className="alert alert-danger">
                                                    {errors.province_id}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                City
                                            </label>
                                            <select
                                                className="form-select"
                                                name="city_id"
                                                value={data.city_id}
                                                onChange={(e) =>
                                                    setData(
                                                        "city_id",
                                                        e.target.value
                                                    )
                                                }
                                                disabled={loadingCities}
                                            >
                                                <option value="">
                                                    Select City
                                                </option>
                                                {loadingCities ? (
                                                    <option disabled>
                                                        Loading cities...
                                                    </option>
                                                ) : (
                                                    cities.map((city) => (
                                                        <option
                                                            key={city.id}
                                                            value={city.id}
                                                        >
                                                            {city.name}
                                                        </option>
                                                    ))
                                                )}
                                            </select>
                                            {errors.city_id && (
                                                <div className="alert alert-danger">
                                                    {errors.city_id}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold">
                                                Status
                                            </label>
                                            <select
                                                className="form-select"
                                                name="status"
                                                value={data.status}
                                                onChange={(e) =>
                                                    setData(
                                                        "status",
                                                        e.target.value
                                                    )
                                                }
                                            >
                                                <option value="active">
                                                    Active
                                                </option>
                                                <option value="inactive">
                                                    Inactive
                                                </option>
                                            </select>
                                            {errors.status && (
                                                <div className="alert alert-danger">
                                                    {errors.status}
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
