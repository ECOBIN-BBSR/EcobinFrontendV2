import { Plus, Trash2, X } from "lucide-react";

function CreatePickupModal({
    form,
    products,
    productsLoading,
    productsError,
    collectors,
    collectorsLoading,
    collectorsError,
    submitting,
    onClose,
    onSubmit,
    onUpdateForm,
    onUpdateSchedule,
    onAddSchedule,
    onRemoveSchedule
}) {
    return (
        <div className="pickup-modal-overlay">
            <div className="pickup-modal">
                <div className="pickup-modal-header">
                    <div>
                        <h2>Create Pickup Request</h2>
                        <p>Provide your product and pickup details.</p>
                    </div>

                    <button type="button" onClick={onClose}>
                        <X />
                    </button>
                </div>

                <form onSubmit={onSubmit}>
                    <div className="pickup-form-grid">

                        {/* Product Dropdown */}
                        <div className="pickup-form-group">
                            <label>Product *</label>

                            <select
                                required
                                value={form.productId}
                                onChange={e =>
                                    onUpdateForm("productId", e.target.value)
                                }
                                disabled={productsLoading || products.length === 0}
                            >
                                <option value="">
                                    {productsLoading
                                        ? "Loading products..."
                                        : products.length === 0
                                            ? "No products available"
                                            : "Select a product"}
                                </option>

                                {products.map(product => (
                                    <option key={product.id} value={product.id}>
                                        {product.name}
                                    </option>
                                ))}
                            </select>

                            {productsError && (
                                <small className="pickup-error-text">
                                    {productsError}
                                </small>
                            )}
                        </div>

                        {/* Collector Dropdown */}
                        <div className="pickup-form-group">
                            <label>Collector *</label>

                            <select
                                required
                                value={form.collectorId}
                                onChange={e =>
                                    onUpdateForm("collectorId", e.target.value)
                                }
                                disabled={collectorsLoading || collectors.length === 0}
                            >
                                <option value="">
                                    {collectorsLoading
                                        ? "Loading collectors..."
                                        : collectors.length === 0
                                            ? "No collectors available"
                                            : "Select a collector"}
                                </option>

                                {collectors.map(collector => (
                                    <option
                                        key={collector.id}
                                        value={collector.id}
                                    >
                                        {collector.name}
                                    </option>
                                ))}
                            </select>

                            {collectorsError && (
                                <small className="pickup-error-text">
                                    {collectorsError}
                                </small>
                            )}
                        </div>
                    </div>

                    {/* Pickup Address */}
                    <div className="pickup-form-group">
                        <label>Pickup Address *</label>

                        <textarea
                            required
                            rows="3"
                            value={form.pickupAddress}
                            onChange={e =>
                                onUpdateForm("pickupAddress", e.target.value)
                            }
                            placeholder="Enter complete pickup address"
                        />
                    </div>

                    {/* Notes */}
                    <div className="pickup-form-group">
                        <label>Notes (Optional)</label>

                        <textarea
                            rows="2"
                            value={form.notes}
                            onChange={e =>
                                onUpdateForm("notes", e.target.value)
                            }
                            placeholder="Additional instructions..."
                        />
                    </div>

                    {/* Proposed Schedules */}
                    <div className="pickup-schedule-section">
                        <div className="pickup-schedule-heading">
                            <div>
                                <h3>Proposed Schedules</h3>
                                <p>Add one or more preferred pickup slots.</p>
                            </div>

                            <button
                                type="button"
                                onClick={onAddSchedule}
                            >
                                <Plus size={16} />
                                Add Slot
                            </button>
                        </div>

                        {form.proposedSchedules.map((schedule, index) => (
                            <div
                                className="pickup-schedule-card"
                                key={index}
                            >
                                <div className="pickup-schedule-card-header">
                                    <strong>
                                        Schedule {index + 1}
                                    </strong>

                                    {form.proposedSchedules.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => onRemoveSchedule(index)}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </div>

                                <div className="pickup-form-grid">
                                    <div className="pickup-form-group">
                                        <label>Start At *</label>

                                        <input
                                            type="datetime-local"
                                            required
                                            value={schedule.startAt}
                                            onChange={e =>
                                                onUpdateSchedule(
                                                    index,
                                                    "startAt",
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>

                                    <div className="pickup-form-group">
                                        <label>End At *</label>

                                        <input
                                            type="datetime-local"
                                            required
                                            min={schedule.startAt || undefined}
                                            value={schedule.endAt}
                                            onChange={e =>
                                                onUpdateSchedule(
                                                    index,
                                                    "endAt",
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Modal Actions */}
                    <div className="pickup-modal-actions">
                        <button
                            type="button"
                            className="pickup-secondary-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="pickup-primary-btn"
                            disabled={submitting}
                        >
                            {submitting ? "Creating..." : "Create Pickup"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreatePickupModal;