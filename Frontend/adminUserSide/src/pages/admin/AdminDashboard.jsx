
import { useEffect, useState } from "react";
import API from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";

function AdminDashboard() {

    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const productRes = await API.get("/products/getProducts");
                const orderRes = await API.get("/orders/getOrders");

                setProducts(productRes.data);
                setOrders(orderRes.data);
            } catch (error) {
                setError(error.response?.data?.message || "Failed to load dashboard");
            }
        };

        fetchData();
    }, []);

    return (
        <DashboardLayout role="admin">

            <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>

            {error && <p className="text-red-600 mb-4">{error}</p>}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                <div className="bg-white p-6 rounded-xl shadow">
                    <p className="text-gray-500">Total Products</p>
                    <h2 className="text-3xl font-bold mt-2">{products.length}</h2>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <p className="text-gray-500">Total Orders</p>
                    <h2 className="text-3xl font-bold mt-2">{orders.length}</h2>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <p className="text-gray-500">Placed Orders</p>
                    <h2 className="text-3xl font-bold mt-2">
                        {orders.filter(order => order.status === "PLACED").length}
                    </h2>
                </div>

            </div>

        </DashboardLayout>
    );
}

export default AdminDashboard;
