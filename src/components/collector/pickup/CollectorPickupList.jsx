import { LoaderCircle, PackageX, AlertCircle } from "lucide-react";

import CollectorPickupCard from "./CollectorPickupCard";

function CollectorPickupList({
    deliveries,
    loading,
    error,
    onRetry,
    onAccept,
    onStartPickup,
    onComplete,
    onCancel,
    onFail,
    onViewDetails
}) {
    if (loading) {
        return (
            <div className="pickup-message">
                <LoaderCircle size={30} className="spin" />
                <h3>Loading deliveries...</h3>
                <p>Please wait while we fetch your deliveries.</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="pickup-message error">
                <AlertCircle size={30} />
                <h3>Unable to load deliveries</h3>
                <p>{error}</p>

                <button type="button" onClick={onRetry}>
                    Try Again
                </button>
            </div>
        );
    }

    if (deliveries.length === 0) {
        return (
            <div className="pickup-message">
                <PackageX size={35} />

                <h3>No deliveries found</h3>

                <p>
                    There are no deliveries matching your search or filter.
                </p>
            </div>
        );
    }

    return (
        <div className="pickup-grid">

            {deliveries.map(delivery => {
                const id = delivery.id ?? delivery.Id;

                return (
                    <CollectorPickupCard
                        key={id}
                        delivery={delivery}
                        onAccept={onAccept}
                        onStartPickup={onStartPickup}
                        onComplete={onComplete}
                        onCancel={onCancel}
                        onFail={onFail}
                        onViewDetails={onViewDetails}
                    />
                );
            })}

        </div>
    );
}

export default CollectorPickupList;