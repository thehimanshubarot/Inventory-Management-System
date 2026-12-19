import { useEffect, useState } from "react";
import API from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";

function MyOrders() {

    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");

    const fetchMyOrders = async () => {
        try {
            const response = await API.get("/orders/myOrders");

            setOrders(response.data.orders);

        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to fetch orders"
            );
        }
    };

    useEffect(() => {
        fetchMyOrders();
    }, []);

    return (
        <DashboardLayout role="user">

            <h1 className="text-2xl font-bold mb-6">
                My Orders
            </h1>

            {error && (
                <p className="bg-red-100 text-red-600 p-3 rounded mb-4">
                    {error}
                </p>
            )}

            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full text-left">

                    <thead className="bg-gray-200">
                        <tr>
                            <th className="p-4">Product</th>
                            <th className="p-4">Quantity</th>
                            <th className="p-4">Total Amount</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        {orders.map((order) => (

                            <tr key={order._id} className="border-t">

                                <td className="p-4">
                                    {order.productId?.name || "Product unavailable"}
                                </td>

                                <td className="p-4">
                                    {order.quantity}
                                </td>

                                <td className="p-4">
                                    ₹{order.totalAmount}
                                </td>

                                <td className="p-4">
                                    <span className={
                                        order.status === "PLACED"
                                            ? "text-green-600 font-semibold"
                                            : "text-red-600 font-semibold"
                                    }>
                                        {order.status}
                                    </span>
                                </td>

                            </tr>

                        ))}

                        {orders.length === 0 && (
                            <tr>
                                <td
                                    colSpan="4"
                                    className="p-5 text-center text-gray-500"
                                >
                                    You have not placed any orders.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </DashboardLayout>
    );
}

export default MyOrders;