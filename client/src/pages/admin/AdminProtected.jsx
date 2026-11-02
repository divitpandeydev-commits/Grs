import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const AdminProtected = () => {

    const adminId = localStorage.getItem("adminId");

    return adminId ? <Outlet /> : <Navigate to="/admin-login" replace />;

};

export default AdminProtected;