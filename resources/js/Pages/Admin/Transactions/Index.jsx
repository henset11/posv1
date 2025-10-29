import { Link, router, usePage } from "@inertiajs/react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import useSalesReducer, {
    setSelectedCustomer,
    setSelectedProduct,
    setQuantity,
    setShowModal,
    setCartItems,
    setProducts,
    calculateSubtotal,
    filterProducts,
    resetSelections,
    setDiscount,
    setCash,
    setPaymentMethod,
    setSearchTerm,
    setShowReceiptModal,
    setShowSnapModal,
    setSelectedCategory,
    setChange,
} from "../../hooks/useSalesReducer";
import Swal from "sweetalert2";
import ReactToPrint from "react-to-print";
import BarcodeScannerComponent from "react-qr-barcode-scanner";
import { formatRupiah } from "../../../Utils/rupiah";
import ProductList from "../../../Components/ProductList";
import Cart from "../../../Components/Cart";
import PaymentSection from "../../../Components/PaymentSection";
import CustomerSelector from "../../../Components/CustomerSelector";
import ModalProduk from "../../../Components/ModalProduk";
import Receipt from "../../../Components/Receipt";

const Sales = () => {
    const {
        errors,
        auth,
        payment_link_url,
        carts = [],
        categories = [],
        products = [],
        customers = [],
    } = usePage().props;

    const { state, dispatch } = useSalesReducer();

    const componentRef = useRef();
    const reactToPrintRef = useRef();
    const isPayingRef = useRef(false);

    const searchInputRef = useRef(null);

    const [transactionSnapshot, setTransactionSnapshot] = useState(null);
    const [showScanner, setShowScanner] = useState(false);

    const showAlert = useCallback((title, text, icon, options = {}) => {
        Swal.fire({ title, text, icon, confirmButtonText: "OK", ...options });
    }, []);

    const toggleModal = useCallback((modalId, show) => {
        const modalElement = document.getElementById(modalId);
        if (modalElement) {
            const modalInstance = show
                ? new window.bootstrap.Modal(modalElement)
                : window.bootstrap.Modal.getInstance(modalElement);
            show ? modalInstance.show() : modalInstance.hide();
        }
    }, []);

    const handleInputChange = (actionCreator) => (e) => {
        const value = e.target.value.replace(/[^\d]/g, "");
        dispatch(actionCreator(value));
    };

    const handleSelectProduct = (product) => {
        dispatch(setSelectedProduct(product));
        dispatch(setShowModal(false));
    };

    const handleDeleteProduct = (id) => {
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
                router.delete(`/admin/sales/delete-from-cart/${id}`, {
                    onSuccess: () => {
                        const updatedCart = state.cartItems.filter(
                            (item) => item.id !== id
                        );
                        dispatch(setCartItems(updatedCart));
                        showAlert(
                            "Deleted!",
                            "Product has been deleted.",
                            "warning",
                            {
                                toast: true,
                                position: "top-end",
                                showConfirmButton: false,
                                timer: 3000,
                            }
                        );
                    },
                    onError: () => {
                        showAlert(
                            "Error!",
                            "Failed to delete product.",
                            "error"
                        );
                    },
                });
            }
        });
    };

    const handleAddToCart = async (product = null) => {
        const selectedProduct = product || state.selectedProduct;

        if (!selectedProduct || !selectedProduct.id) {
            return showAlert("Error!", "Please select a product.", "error");
        }

        const quantity = Number(state.quantity);
        if (!Number.isInteger(quantity) || quantity < 1) {
            return showAlert("Error!", "Quantity must be at least 1.", "error");
        }

        const totalPrice = Number(selectedProduct.selling_price) * quantity;

        const newItem = {
            customer_id: state.selectedCustomer,
            product_id: selectedProduct.id,
            quantity: quantity,
            total_price: totalPrice,
        };

        try {
            await router.post("/admin/sales/add-product", newItem, {
                onSuccess: (page) => {
                    dispatch(setCartItems(page.props.carts || []));

                    dispatch(resetSelections());

                    showAlert(
                        "Added!",
                        "Product has been added to cart.",
                        "success",
                        {
                            toast: true,
                            position: "top-end",
                            showConfirmButton: false,
                            timer: 3000,
                        }
                    );
                },
                onError: (error) => {
                    console.error("Add to cart error: ", error);

                    const message =
                        error.response?.data?.message ||
                        "Failed to add product to cart.";

                    showAlert("Error!", message, "error");
                },
            });
        } catch (error) {
            const message =
                error.response?.data?.message ||
                "An error occurred while adding product to cart.";

            showAlert("Error!", message, "error");
        }
    };

    const handlePrintReceipt = () => {
        setTimeout(() => reactToPrintRef.current?.handlePrint(), 100);
    };

    const handleSnapResponse = (title, text, icon, success, callback) => {
        dispatch(setShowSnapModal(false));
        toggleModal("snapModal", false);
        showAlert(title, text, icon, {
            toast: icon === "success",
            position: icon === "success" ? "top-end" : "center",
            showConfirmButton: icon !== "success",
            timer: icon === "success" ? 3000 : undefined,
        });

        if (success) handlePrintReceipt();
        if (callback) callback();

        if (!success) isPayingRef.current = false;
    };

    const handleProcessPayment = async () => {
        const subTotal = state.subTotal;
        const discount = parseFloat(state.discount) || 0;
        const totalAmount = subTotal - discount;

        const cash =
            state.paymentMethod === "cash" ? parseFloat(state.cash) || 0 : null;

        if (state.paymentMethod === "cash" && cash < totalAmount) {
            return showAlert(
                "Uang Tunai Tidak Cukup!",
                "Jumlah uang tunai tidak boleh kurang dari jumlah total belanja.",
                "error"
            );
        }

        const snapshot = {
            cartItems: [...state.cartItems],
            subTotal,
            discount,
            totalAmount,
            cash,
            change: state.change,
        };
        setTransactionSnapshot(snapshot);

        const transactionData = {
            customer_id: state.selectedCustomer || null,
            total_amount: totalAmount,
            cash: cash,
            change: state.paymentMethod === "cash" ? state.change : null,
            discount: discount,
            cart_items: state.cartItems,
            payment_method: state.paymentMethod,
        };

        try {
            await router.post("/admin/sales/process-payment", transactionData, {
                onSuccess: (page) => {
                    const paymentRef = page.props.payment_link_url;

                    if (state.paymentMethod === "online" && paymentRef) {
                        dispatch(setShowSnapModal(true));
                    } else if (state.paymentMethod === "cash") {
                        showAlert(
                            "Payment Successful!",
                            "Transaction has been completed.",
                            "success",
                            {
                                toast: true,
                                position: "top-end",
                                showConfirmButton: false,
                                timer: 3000,
                            }
                        );

                        Swal.fire({
                            title: "Cetak Struk?",
                            text: "Apakah Anda ingin mencetak struk sekarang?",
                            icon: "question",
                            showCancelButton: true,
                            confirmButtonText: "Ya, Cetak",
                            cancelButtonText: "Tidak, Batalkan",
                        }).then((result) => {
                            if (result.isConfirmed) {
                                dispatch(setShowReceiptModal(true));
                            }
                        });

                        dispatch(setCash(""));
                        dispatch(setChange(0));
                        dispatch(setDiscount(""));
                        dispatch(setQuantity(1));
                    } else {
                        showAlert(
                            "Payment Successful!",
                            "Transaction has been completed.",
                            "success",
                            {
                                toast: true,
                                position: "top-end",
                                showConfirmButton: false,
                                timer: 3000,
                            }
                        );

                        dispatch(setShowReceiptModal(true));
                        dispatch(setCash(""));
                        dispatch(setChange(0));
                        dispatch(setDiscount(""));
                        dispatch(setQuantity(1));
                    }
                },
                onError: () =>
                    showAlert("Error!", "Failed to process payment.", "error"),
            });
        } catch {
            showAlert(
                "Error!",
                "An error occurred while processing payment.",
                "error"
            );
        }
    };

    useEffect(() => {
        if (searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, []);

    useEffect(() => {
        if (!state.showModal) {
            if (searchInputRef.current) {
                searchInputRef.current.focus();
            }
        }
    }, [state.showModal]);

    useEffect(() => {
        const handleBarcodeScan = (e) => {
            if (e.key === "Enter") {
                if (state.searchTerm) {
                    const scannedProduct = state.products.find(
                        (product) => product.barcode === state.searchTerm
                    );
                    if (scannedProduct) {
                        dispatch(setSelectedProduct(scannedProduct));
                        dispatch(setQuantity(1));
                        handleAddToCart();
                    } else {
                        showAlert(
                            "Product Not Found!",
                            "Produk dengan barcode tersebut tidak ditemukan",
                            "error"
                        );
                    }

                    dispatch(setSearchTerm(""));
                }
            }
        };

        window.addEventListener("keydown", handleBarcodeScan);

        return () => {
            window.removeEventListener("keydown", handleBarcodeScan);
        };
    }, [state.searchTerm, state.products, dispatch, showAlert]);

    useEffect(() => {
        if (errors?.quantity) {
            showAlert("Error!", errors.quantity, "error");
        }
    }, [errors, showAlert]);

    useEffect(() => {
        dispatch(filterProducts());
    }, [state.selectedCategory, state.searchTerm, dispatch]);

    useEffect(() => {
        dispatch(setCartItems(carts));
        dispatch(setProducts(products));

        const script = document.createElement("script");
        script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
        script.async = true;

        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, [carts, products, dispatch]);

    useEffect(() => {
        dispatch(calculateSubtotal());
    }, [state.cartItems, dispatch]);

    useEffect(() => {
        if (state.paymentMethod === "cash") {
            const cashValue = parseFloat(state.cash) || 0;
            const discountValue = parseFloat(state.discount) || 0;
            const changeValue = cashValue - (state.subTotal - discountValue);
            dispatch(setChange(changeValue >= 0 ? changeValue : 0));
        } else {
            dispatch(setChange(0));
        }
    }, [
        state.cash,
        state.discount,
        state.subTotal,
        state.paymentMethod,
        dispatch,
    ]);

    useEffect(() => {
        if (payment_link_url && !isPayingRef.current) {
            dispatch(setShowSnapModal(true));
            toggleModal("snapModal", true);
        }
    }, [payment_link_url, dispatch, toggleModal]);

    useEffect(() => {
        if (state.showSnapModal) {
            if (payment_link_url && !isPayingRef.current) {
                isPayingRef.current = true;
                window.snap.pay(payment_link_url, {
                    onSuccess: () => {
                        handleSnapResponse(
                            "Payment Successful!",
                            "Transaction has been completed.",
                            "success",
                            true
                        );
                    },
                    onError: () => {
                        handleSnapResponse(
                            "Payment Failed!",
                            "There was an error processing your payment.",
                            "error",
                            false
                        );
                    },
                    onClose: () => {
                        handleSnapResponse(
                            "Payment Cancelled",
                            "Payment was cancelled.",
                            "info",
                            false,
                            () => {
                                router.visit("/admin/sales", { replace: true });
                            }
                        );
                    },
                });
            }
        }
    }, [state.showSnapModal, payment_link_url]);

    useEffect(() => {
        if (errors?.errors?.length) {
            showAlert("Error!", errors.errors[0], "error");
        }
    }, [errors, showAlert]);

    useEffect(() => {
        const timer = setTimeout(
            () => dispatch({ type: "SET_LOADING", payload: false }),
            1000
        );
        return () => clearTimeout(timer);
    }, [dispatch]);

    useEffect(() => {
        if (state.ShowReceiptModal && transactionSnapshot) {
            setTimeout(() => {
                handlePrintReceipt();
            }, 100);
        }
    }, [state.ShowReceiptModal, transactionSnapshot]);

    const handleBarcodeDetected = (err, result) => {
        if (result) {
            const scannedBarcode = result.text;
            dispatch(setSearchTerm(scannedBarcode));
            setShowScanner(false);

            const scannedProduct = state.product.find(
                (product) => product.barcode === scannedBarcode
            );

            if (scannedProduct) {
                dispatch(setSelectedProduct(scannedProduct));
                dispatch(setQuantity(1));
                handleAddToCart(scannedProduct);
            } else {
                showAlert(
                    "Product Not Found!",
                    "Produk dengan barcode tersebut tidak ditemukan",
                    "error"
                );
            }

            dispatch(setSearchTerm(""));
        }
    };

    return (
        <div className="container-fluid mt-4">
            <div className="row gx-4">
                <div className="col-md-6">
                    <div className="card shadow mb-4">
                        <div className="card-body">
                            <div className="row mb-4">
                                <Link
                                    href="/admin/dashboard"
                                    className="btn btn-sm btn-secondary"
                                >
                                    <i className="bi bi-arrow-lef"></i> Back
                                </Link>

                                <div className="col-md-4">
                                    <label className="form-label">
                                        Filter by Category
                                    </label>
                                    <select
                                        className="form-select"
                                        onChange={(e) =>
                                            dispatch(
                                                setSelectedCategory(
                                                    e.target.value
                                                )
                                            )
                                        }
                                    >
                                        <option value="">All categories</option>
                                        {categories.map((category) => (
                                            <option
                                                key={category.id}
                                                value={category.id}
                                            >
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="col-md-8">
                                    <label className="form-label">
                                        Search Product
                                    </label>
                                    <div className="mb-3">
                                        <input
                                            className="form-control"
                                            id="search-product"
                                            type="text"
                                            placeholder="Search product by name or barcode"
                                            value={state.searchTerm}
                                            onChange={(e) =>
                                                dispatch(
                                                    setSearchTerm(
                                                        e.target.value
                                                    )
                                                )
                                            }
                                            ref={searchInputRef}
                                        />
                                    </div>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() =>
                                            setShowScanner(!showScanner)
                                        }
                                    >
                                        <i className="fas fa-camera"></i> Scan
                                    </button>
                                </div>
                            </div>

                            {showScanner && (
                                <div className="mb-4">
                                    <BarcodeScannerComponent
                                        width={300}
                                        height={300}
                                        onUpdate={handleBarcodeDetected}
                                    />
                                    <button
                                        className="btn btn-danger w-100 mt-2"
                                        onClick={() => setShowScanner(false)}
                                    >
                                        <i className="fas fa-time"></i> Cancel
                                        Scan
                                    </button>
                                </div>
                            )}

                            <ProductList
                                products={state.filteredProducts}
                                loading={state.loading}
                                onSelectProduct={handleSelectProduct}
                            />
                        </div>
                    </div>

                    <CustomerSelector
                        customers={customers}
                        selectedCustomer={state.selectedCustomer}
                        onSelectCustomer={(value) =>
                            dispatch(setSelectedCustomer(value))
                        }
                        cashierName={auth.user.name}
                    />

                    <div className="card shadow">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-8">
                                    <label className="form-label">
                                        Select Product
                                    </label>
                                    <div className="position-relative">
                                        <input
                                            className="form-control bg-light pe-5"
                                            type="text"
                                            placeholder="Click to select product"
                                            aria-label="Select Product"
                                            value={
                                                state.selectedProduct?.name ||
                                                ""
                                            }
                                            readOnly
                                            data-bs-toggle="modal"
                                            data-bs-target="#productModal"
                                        />
                                        <button
                                            className="bg-transparent px-2 py-0 border-0 position-absolute top-50 end-0 translate-middle-y"
                                            type="button"
                                            data-bs-toggle="modal"
                                            data-bs-target="#productModal"
                                        >
                                            <i className="fas fa-search fs-6 text-primary"></i>
                                        </button>
                                    </div>

                                    <label className="form-label">
                                        Quantity
                                    </label>
                                    <input
                                        className="form-control"
                                        type="number"
                                        value={state.quantity}
                                        onChange={handleInputChange(
                                            setQuantity
                                        )}
                                        min="1"
                                    />
                                </div>

                                <div className="col-md-4 d-flex align-items-end mt-3">
                                    <button
                                        className="btn btn-success w-100 mt-md-0 py-md-6 btn-mobile-lg"
                                        id="add-product-button"
                                        onClick={() => handleAddToCart()}
                                    >
                                        <i className="bi bi-cart-plus"></i> Add
                                        Product
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card shadow mb-4">
                        <div className="card-body">
                            <h5 className="card-title mb-4">
                                Keranjang belanja
                            </h5>
                            <Cart
                                cartItems={state.cartItems}
                                onDelete={handleDeleteProduct}
                            />
                            <hr className="my-4" />
                            <div className="d-flex justify-content-between align-items-center">
                                <label className="form-label mb-0">
                                    Sub Total
                                </label>
                                <h4 className="fw-bold mb-0">
                                    {formatRupiah(state.subTotal)}
                                </h4>
                            </div>
                        </div>
                    </div>

                    <PaymentSection
                        discount={state.discount}
                        onDiscountChange={handleInputChange(setDiscount)}
                        subTotal={state.subTotal}
                        paymentMethod={state.paymentMethod}
                        onPaymentMethodChange={(e) =>
                            dispatch(setPaymentMethod(e.target.value))
                        }
                        cash={state.cash}
                        onCashChange={handleInputChange(setCash)}
                        change={state.change}
                        onProcessPayment={handleProcessPayment}
                    />
                </div>
            </div>

            <ModalProduk
                products={state.filteredProducts}
                onSelect={handleSelectProduct}
                showModal={state.showModal}
                onClose={() => dispatch(setShowModal(false))}
            />

            {transactionSnapshot && (
                <div style={{ display: "none" }}>
                    <Receipt
                        ref={componentRef}
                        cartItems={transactionSnapshot.cartItems}
                        subTotal={transactionSnapshot.subTotal}
                        discount={transactionSnapshot.discount}
                        totalAmount={transactionSnapshot.totalAmount}
                        cash={transactionSnapshot.cash}
                        change={transactionSnapshot.change}
                    />
                </div>
            )}

            {state.ShowReceiptModal && transactionSnapshot && (
                <div
                    className="modal fade show"
                    style={{ display: "block" }}
                    tabIndex="-1"
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <ReactToPrint
                                content={() => componentRef.current}
                                onAfterPrint={() => {
                                    dispatch(setShowReceiptModal(false));
                                    dispatch(setCartItems([]));
                                    setTransactionSnapshot(null);
                                    router.get(
                                        "/admin/sales",
                                        {},
                                        { replace: true }
                                    );
                                }}
                                ref={reactToPrintRef}
                            />
                        </div>
                    </div>
                </div>
            )}

            <div
                className="modal fade"
                id="snapModal"
                tabIndex="-1"
                aria-labelledby="snapModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-centered"></div>
            </div>
        </div>
    );
};

export default Sales;
