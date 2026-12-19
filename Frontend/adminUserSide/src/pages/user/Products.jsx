
import { useEffect, useState } from "react";
import API from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";

function Products() {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [quantities, setQuantities] = useState({});
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const fetchProducts = async () => {
        try {
            const response = await API.get("/products/getProducts", {
                params: { search }
            });

            setProducts(response.data);

        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch products");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [search]);

    const placeOrder = async (productId) => {

        const quantity = Number(quantities[productId] || 1);

        try {
            setMessage("");
            setError("");

            if (!Number.isInteger(quantity) || quantity < 1) {
                setError("Please enter a valid quantity");
                return;
            }

            await API.post("/orders/placeOrder", {
                productId,
                quantity
            });

            setMessage("Order placed successfully!");

            fetchProducts();

        } catch (error) {
            setError(error.response?.data?.message || "Unable to place order");
        }
    };

    return (
        <DashboardLayout role="user">

            <h1 className="text-2xl font-bold mb-6">Available Products</h1>

            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-96 border p-3 rounded-lg mb-6 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {message && <p className="bg-green-100 text-green-700 p-3 rounded mb-4">{message}</p>}
            {error && <p className="bg-red-100 text-red-600 p-3 rounded mb-4">{error}</p>}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                {products.map((product) => (

                    <div key={product._id} className="bg-white rounded-xl shadow p-6">

                        <h2 className="text-xl font-bold">{product.name}</h2>

                        <p className="text-blue-600 text-lg font-semibold mt-3">
                            ₹{product.price}
                        </p>

                        <p className="text-gray-500 mt-2">
                            Available Stock: {product.stock}
                        </p>

                        {product.stock > 0 ? (
                            <>
                                <input
                                    type="number"
                                    min="1"
                                    max={product.stock}
                                    value={quantities[product._id] || 1}
                                    onChange={(e) => setQuantities({
                                        ...quantities,
                                        [product._id]: e.target.value
                                    })}
                                    className="w-full border p-2 rounded-lg mt-4"
                                />

                                <button
                                    onClick={() => placeOrder(product._id)}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-3"
                                >
                                    Place Order
                                </button>
                            </>
                        ) : (
                            <p className="text-red-600 font-semibold mt-4">
                                Out of Stock
                            </p>
                        )}

                    </div>

                ))}

            </div>

            {products.length === 0 && (
                <p className="text-gray-500">No products found.</p>
            )}

        </DashboardLayout>
    );
}

export default Products;
