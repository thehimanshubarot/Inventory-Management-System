
import { useEffect, useState } from "react";
import API from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";

function ManageProducts() {

    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");

    const fetchProducts = async () => {
        try {
            const response = await API.get("/products/getProducts");
            setProducts(response.data);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch products");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <DashboardLayout role="admin">

            <h1 className="text-2xl font-bold mb-6">Manage Products</h1>

            {error && <p className="text-red-600 mb-4">{error}</p>}

            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full text-left">

                    <thead className="bg-gray-200">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Stock</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((product) => (
                            <tr key={product._id} className="border-t">
                                <td className="p-4">{product.name}</td>
                                <td className="p-4">₹{product.price}</td>
                                <td className="p-4">{product.stock}</td>
                            </tr>
                        ))}

                        {products.length === 0 && (
                            <tr>
                                <td colSpan="3" className="p-5 text-center text-gray-500">
                                    No products found
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>

            </div>

        </DashboardLayout>
    );
}

export default ManageProducts;
