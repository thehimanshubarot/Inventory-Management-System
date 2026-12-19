
import { NavLink, useNavigate } from "react-router-dom";

function DashboardLayout({ children, role }) {

    const navigate = useNavigate();

    const adminLinks = [
        { name: "Dashboard", path: "/admin" },
        { name: "Add Product", path: "/admin/add-product" },
        { name: "All Products", path: "/admin/products" },
        { name: "All Orders", path: "/admin/orders" }
    ];

    const userLinks = [
        { name: "Dashboard", path: "/user" },
        { name: "Products", path: "/user/products" },
        { name: "My Orders", path: "/user/orders" }
    ];

    const links = role === "admin" ? adminLinks : userLinks;

    const user = JSON.parse(localStorage.getItem("user") || "null");

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-gray-100 flex">

            <aside className="w-64 bg-white shadow-md p-5">

                <h1 className="text-xl font-bold text-blue-600 mb-8">
                    Inventory System
                </h1>

                <p className="text-sm text-gray-500 mb-4">
                    {role.toUpperCase()} PANEL
                </p>

                <nav className="flex flex-col gap-3">

                    {links.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === "/admin" || link.path === "/user"}
                            className={({ isActive }) =>
                                `block px-4 py-3 rounded-lg ${isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-700 hover:bg-gray-100"
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                </nav>

                <button
                    onClick={logout}
                    className="w-full mt-8 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg"
                >
                    Logout
                </button>

            </aside>

            <main className="flex-1 p-8">

                <div className="flex justify-between items-center mb-8">

                    <h2 className="text-2xl font-bold text-gray-800">
                        {role === "admin" ? "Admin Panel" : "User Panel"}
                    </h2>

                    <p className="text-gray-600">
                        Welcome, {user?.name}
                    </p>

                </div>

                {children}

            </main>

        </div>
    );
}

export default DashboardLayout;
