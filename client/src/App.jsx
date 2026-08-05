import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";

import Dashboard from "./pages/admin/Dashboard";
import Foods from "./pages/admin/Foods";
import AddFood from "./pages/admin/AddFood";
import EditFood from "./pages/admin/EditFood";
import AdminOrders from "./pages/admin/Orders";
import Users from "./pages/admin/Users";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminProtectedRoute from "./components/AdminProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/home" element={<Home />} />

      <Route path="/cart" element={<Cart />} />
      
      <Route path="/orders" element={<Orders />} />

      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="/admin/foods" element={<Foods />} />
      <Route path="/admin/add-food" element={<AddFood />} />
      <Route path="/admin/edit-food/:id" element={<EditFood />} />
      <Route path="/admin/orders" element={<AdminOrders />} />
      <Route path="/admin/users" element={<Users />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      
    </Routes>
  );
}

export default App;