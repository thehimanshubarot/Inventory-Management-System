
import { useState } from "react";
import API from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";

function AddProduct() {

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        stock: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setError("");
            setMessage("");

            const response = await API.post("/products/addProducts", {
                name: formData.name,
                price: Number(formData.price),
                stock: Number(formData.stock)
            });

            setMessage(response.data.message || "Product added successfully");

            setFormData({
                name: "",
                price: "",
                stock: ""
            });

        } catch (error) {
            setError(error.response?.data?.message || "Failed to add product");
        }
    };

    return (
        <DashboardLayout role="admin">

            <div className="max-w-xl bg-white p-6 rounded-xl shadow">

                <h1 className="text-2xl font-bold mb-6">Add New Product</h1>

                {message && <p className="bg-green-100 text-green-700 p-3 rounded mb-4">{message}</p>}
                {error && <p className="bg-red-100 text-red-600 p-3 rounded mb-4">{error}</p>}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block mb-2 font-medium">Product Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Enter product name"
                            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">Price</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                            required
                            placeholder="Enter price"
                            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">Stock</label>
                        <input
                            type="number"
                            name="stock"
                            value={formData.stock}
                            onChange={handleChange}
                            min="0"
                            step="1"
                            required
                            placeholder="Enter stock quantity"
                            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                        Add Product
                    </button>

                </form>

            </div>

        </DashboardLayout>
    );
}

export default AddProduct;
