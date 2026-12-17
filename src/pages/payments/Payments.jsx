
import { useEffect, useState } from "react";

import {
    RefreshCw,
    LoaderCircle,
    CircleAlert,
    Wallet
} from "lucide-react";

import PaymentProgress from "../../components/payments/PaymentProgress";
import PaymentTimeline from "../../components/payments/PaymentTimeline";
import PaymentHistory from "../../components/payments/PaymentHistory";

import { useAuth } from "../../context/AuthContext";
import { getMyPayments } from "../../services/paymentService";

import "../../Styles/payments/payments.css";

function Payments() {

    const { user, logout } = useAuth();

    const [payments, setPayments] = useState([]);
    const [selectedPaymentId, setSelectedPaymentId] =
        useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshCount, setRefreshCount] = useState(0);

    const userId = user?.userId;
    const accountType = user?.accountType;

    // Retrieve payments belonging to the logged-in user

    useEffect(() => {

        if (!userId) {
            return;
        }

        const controller = new AbortController();

        async function fetchPayments() {

            setLoading(true);
            setError("");

            try {

                const response = await getMyPayments(
                    controller.signal
                );

                if (controller.signal.aborted) {
                    return;
                }

                if (!Array.isArray(response)) {
                    throw new Error(
                        "Unexpected payment response."
                    );
                }

                setPayments(response);

                setSelectedPaymentId((previousId) => {

                    const paymentExists = response.some(
                        (payment) => payment.id === previousId
                    );

                    return paymentExists
                        ? previousId
                        : response[0]?.id ?? null;

                });

            } catch (err) {

                if (controller.signal.aborted) {
                    return;
                }

                setPayments([]);
                setSelectedPaymentId(null);

                const status = err.response?.status;

                if (status === 401) {

                    setError(
                        "Your session has expired. Please log in again."
                    );

                } else if (status === 403) {

                    setError(
                        "You do not have permission to access these payments."
                    );

                } else {

                    setError(
                        err.response?.data?.detail ||
                        err.response?.data?.message ||
                        err.response?.data?.title ||
                        err.message ||
                        "Unable to retrieve payments."
                    );

                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }
        }

        fetchPayments();

        return () => controller.abort();

    }, [userId, accountType, refreshCount]);

    // Find the selected payment

    const selectedPayment = payments.find(
        (payment) => payment.id === selectedPaymentId
    );

    function refreshPayments() {

        setRefreshCount(
            (previous) => previous + 1
        );

    }

    const subtitle =
        accountType === "Seller"
            ? "Track your incoming payments and transaction history."
            : "Track your payment status and transaction history.";

    return (

        <div className="payments-page">

            {/* Page heading */}

            <div className="payments-heading">

                <div className="page-heading">

                    <h1 className="page-title">
                        Payments
                    </h1>

                    <p className="page-subtitle">
                        {subtitle}
                    </p>

                </div>

                <button
                    type="button"
                    className="refresh-button"
                    onClick={refreshPayments}
                    disabled={loading}
                >

                    <RefreshCw
                        size={16}
                        className={loading ? "spinning" : ""}
                    />

                    Refresh

                </button>

            </div>

            {/* Loading state */}

            {loading ? (

                <div
                    className="payment-feedback-card"
                    role="status"
                >

                    <LoaderCircle
                        size={30}
                        className="spinning"
                    />

                    <h3>Loading payments</h3>

                    <p>
                        Retrieving your payment records...
                    </p>

                </div>

            ) : error ? (

                /* Error state */

                <div
                    className="payment-feedback-card error-state"
                    role="alert"
                >

                    <CircleAlert size={30} />

                    <h3>Unable to load payments</h3>

                    <p>{error}</p>

                    <div className="feedback-actions">

                        <button
                            type="button"
                            className="refresh-button"
                            onClick={refreshPayments}
                        >
                            Try Again
                        </button>

                        <button
                            type="button"
                            className="refresh-button"
                            onClick={async () => {
                                try {
                                    await logout();
                                } catch {
                                    // AuthContext clears the user
                                    // even if logout fails.
                                }
                            }}
                        >
                            Log Out
                        </button>

                    </div>

                </div>

            ) : payments.length === 0 ? (

                /* Empty state */

                <div className="payment-feedback-card">

                    <div className="empty-payment-icon">
                        <Wallet size={28} strokeWidth={1.5} />
                    </div>

                    <h3>No payments yet</h3>

                    <p>
                        Your payment records will appear here
                        once they become available.
                    </p>

                </div>

            ) : (

                /* Payment records */

                <>

                    {selectedPayment && (

                        <>

                            <PaymentProgress
                                payment={selectedPayment}
                            />

                            <PaymentTimeline
                                payment={selectedPayment}
                            />

                        </>

                    )}

                    <PaymentHistory
                        payments={payments}
                        selectedPaymentId={selectedPaymentId}
                        onSelectPayment={setSelectedPaymentId}
                    />

                </>

            )}

        </div>

    );

}

export default Payments;
