import { useEffect, useState } from "react";
import API from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";

function UserDashboard() {

    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchData = async () => {
            try {

                const productRes = await API.get("/products/getProducts");

                const orderRes = await API.get("/orders/myOrders");

                setProducts(productRes.data);

                setOrders(orderRes.data.orders);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load dashboard"
                );
            }
        };

        fetchData();

    }, []);

    return (
        <DashboardLayout role="user">

            <h1 className="text-2xl font-bold mb-6">
                My Dashboard
            </h1>

            {error && (
                <p className="text-red-600 mb-4">{error}</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                <div className="bg-white p-6 rounded-xl shadow">

                    <p className="text-gray-500">
                        Available Products
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        {products.length}
                    </h2>

                </div>

                <div className="bg-white p-6 rounded-xl shadow">

                    <p className="text-gray-500">
                        My Total Orders
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        {orders.length}
                    </h2>

                </div>

                <div className="bg-white p-6 rounded-xl shadow">

                    <p className="text-gray-500">
                        Active Orders
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        {orders.filter(
                            order => order.status === "PLACED"
                        ).length}
                    </h2>

                </div>

            </div>

        </DashboardLayout>
    );
}

export default UserDashboard;