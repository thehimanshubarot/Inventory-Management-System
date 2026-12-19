
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./components/protectedRoutes";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AddProduct from "./pages/admin/AddProduct";
import ManageProducts from "./pages/admin/ManageProduct";
import AllOrders from "./pages/admin/AllOrder";

import UserDashboard from "./pages/user/UserDashboard";
import Products from "./pages/user/Products";
import MyOrders from "./pages/user/MyOrder";

function App() {

    return (
        <Routes>

            {/* Public Routes */}
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRole="admin" />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/add-product" element={<AddProduct />} />
                <Route path="/admin/products" element={<ManageProducts />} />
                <Route path="/admin/orders" element={<AllOrders />} />
            </Route>

            {/* User Routes */}
            <Route element={<ProtectedRoute allowedRole="user" />}>
                <Route path="/user" element={<UserDashboard />} />
                <Route path="/user/products" element={<Products />} />
                <Route path="/user/orders" element={<MyOrders />} />
            </Route>

            {/* Unknown Route */}
            <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
    );
}

export default App;
