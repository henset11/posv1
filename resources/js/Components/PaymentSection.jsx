import React from "react";
import { formatRupiah } from "../Utils/rupiah";

const PaymentSection = ({
    discount,
    onDiscountChange,
    subTotal = 0,
    paymentMethod,
    onPaymentMethodChange,
    cash,
    onCashChange,
    change = 0,
    onProcessPayment,
    isProcessing = false,
}) => {
    const grandTotal = Math.max(0, subTotal - (discount || 0));

    return (
        <div className="card shadow-lg">
            <div className="card-body">
                <div className="row g-4">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <h5>Discount</h5>
                            <div className="input-group">
                                <span className="input-group-text">Rp</span>
                                <input
                                    className="form-control p-3"
                                    type="number"
                                    placeholder="0"
                                    value={discount || ""}
                                    onChange={onDiscountChange}
                                    disabled={isProcessing}
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <h5>Payment Method</h5>
                            <div className="d-flex">
                                <div className="form-check me-3">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="paymentMethod"
                                        id="paymentMethodCash"
                                        value="cash"
                                        checked={paymentMethod === "cash"}
                                        onChange={onPaymentMethodChange}
                                        disabled={isProcessing}
                                    />
                                    <label
                                        className="form-check-label"
                                        htmlFor="paymentMethodCash"
                                    >
                                        Cash
                                    </label>
                                </div>
                                <div className="form-check me-3">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="paymentMethod"
                                        id="paymentMethodOnline"
                                        value="online"
                                        checked={paymentMethod === "online"}
                                        onChange={onPaymentMethodChange}
                                        disabled={isProcessing}
                                    />
                                    <label
                                        className="form-check-label"
                                        htmlFor="paymentMethodOnline"
                                    >
                                        Online
                                    </label>
                                </div>
                            </div>
                        </div>

                        {paymentMethod === "cash" && (
                            <div className="mb-3">
                                <h5>Cash</h5>
                                <div className="input-group">
                                    <span className="input-group-text">Rp</span>
                                    <input
                                        className="form-control p-3"
                                        type="number"
                                        placeholder="0"
                                        value={cash || ""}
                                        onChange={onCashChange}
                                        disabled={isProcessing}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="col-md-6">
                        <div className="p-4 bg-light rounded-3 mb-4">
                            <h6 className="mb-2">
                                Grand Total (Setelah diskon)
                            </h6>
                            <h2 className="mb-0 fs-1 text-primary">
                                {grandTotal > 0
                                    ? formatRupiah(grandTotal)
                                    : "Rp 0"}
                            </h2>
                            {discount > 0 && (
                                <div className="text-success mt-2">
                                    <small>
                                        <strong>
                                            Diskon: {formatRupiah(discount)}
                                        </strong>
                                    </small>
                                </div>
                            )}
                        </div>

                        {paymentMethod === "cash" && (
                            <div className="p-4 bg-primary bg-opacity-10 rounded-3 mb-4">
                                <h6 className="mb-2">
                                    Change (Uang Kembalian)
                                </h6>
                                <h2 className="mb-0 fs-1 text-primary">
                                    {change > 0 ? formatRupiah(change) : "Rp 0"}
                                </h2>
                            </div>
                        )}

                        <div className="d-grid gap-2">
                            <button
                                className="btn btn-success btn-md py-3"
                                onClick={onProcessPayment}
                                disabled={isProcessing}
                            >
                                {isProcessing ? (
                                    <>
                                        <span
                                            className="spinner-border spinner-border-sm me-2"
                                            role="status"
                                            aria-hidden="true"
                                        ></span>
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <i className="bi bi-cash-stack me-2"></i>{" "}
                                        Process Payment
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentSection;
