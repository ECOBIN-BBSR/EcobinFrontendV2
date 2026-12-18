
import { useEffect, useRef, useState } from "react";
import {
    CalendarDays,
    CloudUpload,
    ImagePlus,
    X,
    ArrowRight
} from "lucide-react";

import "../../Styles/products/addProduct.css";
import { getAllProductCategories } from "../../services/productService";

const conditions = [
    "NEW",
    "LIKE_NEW",
    "GOOD",
    "FAIR",
    "FOR_PARTS"
];

const getToday = () => {
    const date = new Date();
    const offset = date.getTimezoneOffset();

    return new Date(date.getTime() - offset * 60000)
        .toISOString()
        .slice(0, 10);
};

function AddProduct({ onSubmit }) {
    const fileInputRef = useRef(null);
    const deadlineInputRef = useRef(null);

    const [formData, setFormData] = useState({
        categoryId: "",
        name: "",
        description: "",
        askingPrice: "",
        weight: "",
        condition: "",
        brand: "",
        model: "",
        quantity: 1,
        bidDeadline: ""
    });

    const [images, setImages] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);
    const [categoriesLoading, setCategoriesLoading] = useState(true);
    const [categoryError, setCategoryError] = useState("");

    useEffect(() => {
        let isCurrent = true;

        const fetchCategories = async () => {
            try {
                const result = await getAllProductCategories();
                if (!Array.isArray(result)) {
                    throw new Error("The category service returned an invalid category list.");
                }

                if (isCurrent) {
                    setCategories(result);
                }
            } catch (fetchError) {
                if (isCurrent) {
                    setCategoryError(
                        fetchError.response?.data?.message ||
                        fetchError.message ||
                        "Unable to load product categories."
                    );
                }
            } finally {
                if (isCurrent) {
                    setCategoriesLoading(false);
                }
            }
        };

        fetchCategories();

        return () => {
            isCurrent = false;
        };
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setError("");
    };

    const handleImageChange = (e) => {
        const selectedFiles = Array.from(e.target.files || []);
        const validTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        const validFiles = [];

        for (const file of selectedFiles) {
            if (!validTypes.includes(file.type)) {
                setError("Only JPG, JPEG, PNG and WEBP images are allowed.");
                continue;
            }

            if (file.size > 5 * 1024 * 1024) {
                setError("Each image must be smaller than 5 MB.");
                continue;
            }

            validFiles.push(file);
        }

        setImages((prev) => {
            const combined = [...prev, ...validFiles];

            if (combined.length > 5) {
                setError("You can upload a maximum of 5 images.");
            }

            return combined.slice(0, 5);
        });

        e.target.value = "";
    };

    const removeImage = (index) => {
        setImages((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (images.length === 0) {
            setError("Please upload at least one product image.");
            return;
        }

        if (!formData.categoryId) {
            setError("Please select a product category.");
            return;
        }

        if (!formData.bidDeadline) {
            setError("Please select a bid deadline.");
            return;
        }

        const today = getToday();

        if (formData.bidDeadline <= today) {
            setError("Please select a future date for the bid deadline.");
            return;
        }

        const selectedDate = new Date(
            `${formData.bidDeadline}T00:00:00`
        );

        const now = new Date();

        // Deadline uses the selected date and current local time.
        selectedDate.setHours(
            now.getHours(),
            now.getMinutes(),
            now.getSeconds(),
            0
        );

        const payload = {
            ...formData,
            askingPrice: Number(formData.askingPrice),
            weight: Number(formData.weight),
            name: formData.name.trim(),
            description: formData.description.trim(),
            brand: formData.brand.trim(),
            model: formData.model.trim(),
            quantity: Number(formData.quantity),
            bidDeadline: `${selectedDate.getFullYear()}-${String(
                selectedDate.getMonth() + 1
            ).padStart(2, "0")}-${String(
                selectedDate.getDate()
            ).padStart(2, "0")}T${String(
                selectedDate.getHours()
            ).padStart(2, "0")}:${String(
                selectedDate.getMinutes()
            ).padStart(2, "0")}:${String(
                selectedDate.getSeconds()
            ).padStart(2, "0")}`,
            images
        };

        try {
            setLoading(true);

            if (onSubmit) {
                await onSubmit(payload);
            }

            setFormData({
                categoryId: "",
                name: "",
                description: "",
                askingPrice: "",
                weight: "",
                condition: "",
                brand: "",
                model: "",
                quantity: 1,
                bidDeadline: ""
            });

            setImages([]);
        } catch (err) {
            setError(
                err.message || "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const openDeadlinePicker = () => {
        const input = deadlineInputRef.current;

        if (input?.showPicker) {
            input.showPicker();
        } else {
            input?.focus();
        }
    };

    return (
        <div className="add-product-page">
            <form
                className="add-product-form"
                onSubmit={handleSubmit}
            >
                <h3>Basic Information</h3>

                {/* Category and condition */}
                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="product-category">
                            Category *
                        </label>

                        <select
                            id="product-category"
                            name="categoryId"
                            value={formData.categoryId}
                            onChange={handleChange}
                            required
                            disabled={categoriesLoading || Boolean(categoryError)}
                        >
                            <option value="">
                                {categoriesLoading ? "Loading categories..." : "Select category"}
                            </option>

                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        {categoryError && (
                            <small className="form-error" role="alert">
                                {categoryError}
                            </small>
                        )}
                    </div>

                    <div className="form-field">
                        <label htmlFor="product-condition">
                            Condition *
                        </label>

                        <select
                            id="product-condition"
                            name="condition"
                            value={formData.condition}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select condition</option>

                            {conditions.map((condition) => (
                                <option key={condition} value={condition}>
                                    {condition.replaceAll("_", " ")}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Product title */}
                <div className="form-field">
                    <label htmlFor="product-title">
                        Product Title *
                    </label>

                    <input
                        id="product-title"
                        type="text"
                        name="name"
                        placeholder="e.g. Dell Inspiron 15 Laptop"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Description */}
                <div className="form-field">
                    <label htmlFor="product-description">
                        Description *
                    </label>

                    <textarea
                        id="product-description"
                        name="description"
                        placeholder="Describe your product, its features and condition..."
                        rows="3"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Asking price and weight */}
                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="product-asking-price">
                            Asking Price *
                        </label>

                        <input
                            id="product-asking-price"
                            type="number"
                            name="askingPrice"
                            min="0"
                            step="0.01"
                            placeholder="e.g. 99.99"
                            value={formData.askingPrice}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="product-weight">
                            Weight (kg) *
                        </label>

                        <input
                            id="product-weight"
                            type="number"
                            name="weight"
                            min="0"
                            step="0.001"
                            placeholder="e.g. 1.250"
                            value={formData.weight}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                {/* Brand and model */}
                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="product-brand">
                            Brand
                        </label>

                        <input
                            id="product-brand"
                            type="text"
                            name="brand"
                            placeholder="e.g. Dell"
                            value={formData.brand}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="product-model">
                            Model
                        </label>

                        <input
                            id="product-model"
                            type="text"
                            name="model"
                            placeholder="e.g. Inspiron 15"
                            value={formData.model}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Quantity */}
                <div className="form-field">
                    <label htmlFor="product-quantity">
                        Quantity *
                    </label>

                    <input
                        id="product-quantity"
                        type="number"
                        name="quantity"
                        min="1"
                        step="1"
                        value={formData.quantity}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Bid deadline */}
                <div className="form-field">
                    <label htmlFor="bid-deadline">
                        Bid Deadline *
                    </label>

                    <div
                        className="deadline-picker"
                        onClick={openDeadlinePicker}
                    >
                        <CalendarDays size={18} />

                        <input
                            ref={deadlineInputRef}
                            id="bid-deadline"
                            type="date"
                            name="bidDeadline"
                            min={getToday()}
                            value={formData.bidDeadline}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <small>
                        Bidding closes on the selected date at the current time.
                    </small>
                </div>

                {/* Image upload */}
                <h3 className="images-heading">
                    Product Images
                </h3>

                <div
                    className="image-upload-area"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <CloudUpload size={25} />

                    <p>Upload product images</p>

                    <small>JPG, JPEG, PNG or WEBP</small>
                    <small>Maximum 5 MB per image · Up to 5 images</small>

                    <button
                        type="button"
                        className="upload-image-button"
                    >
                        <ImagePlus size={15} />
                        Upload Images
                    </button>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        hidden
                        onChange={handleImageChange}
                    />
                </div>

                {/* Image previews */}
                {images.length > 0 && (
                    <div className="uploaded-images">
                        {images.map((image, index) => (
                            <div
                                className="uploaded-image"
                                key={`${image.name}-${index}`}
                            >
                                <img
                                    src={URL.createObjectURL(image)}
                                    alt={image.name}
                                />

                                <button
                                    type="button"
                                    onClick={() => removeImage(index)}
                                    aria-label="Remove image"
                                >
                                    <X size={15} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Error */}
                {error && (
                    <p className="form-error">
                        {error}
                    </p>
                )}

                {/* Footer */}
                <div className="form-footer">
                    <span>* Required fields</span>

                    <button
                        type="submit"
                        className="publish-product-button"
                        disabled={loading}
                    >
                        {loading ? "Publishing..." : "Publish Product"}

                        {!loading && <ArrowRight size={17} />}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddProduct;
