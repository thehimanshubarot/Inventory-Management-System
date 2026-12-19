import { useEffect, useState } from "react";
import API from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";

function AllOrders() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchOrders = async () => {
        try {
            const response = await API.get("/orders/getOrders");
            setOrders(response.data);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch orders");
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const cancelOrder = async (orderId) => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) return;

        try {
            setError("");
            setMessage("");

            const response = await API.patch(
                `/orders/${orderId}/cancelOrder`
            );

            setMessage(response.data.message || "Order cancelled successfully");

            fetchOrders();

        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to cancel order"
            );
        }
    };

    return (
        <DashboardLayout role="admin">

            <h1 className="text-2xl font-bold mb-6">All Orders</h1>

            {error && (
                <p className="text-red-600 mb-4">{error}</p>
            )}

            {message && (
                <p className="text-green-600 mb-4">{message}</p>
            )}

            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full text-left">

                    <thead className="bg-gray-200">
                        <tr>
                            <th className="p-4">Product</th>
                            <th className="p-4">Quantity</th>
                            <th className="p-4">Total</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order) => (
                            <tr key={order._id} className="border-t">

                                <td className="p-4">
                                    {order.productId?.name || "Product unavailable"}
                                </td>

                                <td className="p-4">{order.quantity}</td>

                                <td className="p-4">₹{order.totalAmount}</td>

                                <td className="p-4">
                                    <span className={
                                        order.status === "PLACED"
                                            ? "text-green-600 font-semibold"
                                            : "text-red-600 font-semibold"
                                    }>
                                        {order.status}
                                    </span>
                                </td>

                                <td className="p-4">
                                    {order.status === "PLACED" ? (
                                        <button
                                            onClick={() => cancelOrder(order._id)}
                                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                                        >
                                            Cancel
                                        </button>
                                    ) : (
                                        <span className="text-gray-400">
                                            Cancelled
                                        </span>
                                    )}
                                </td>

                            </tr>
                        ))}

                        {orders.length === 0 && (
                            <tr>
                                <td colSpan="5" className="p-5 text-center text-gray-500">
                                    No orders found
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>

            </div>

        </DashboardLayout>
    );
}

export default AllOrders;