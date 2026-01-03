import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import DashboardLayout from "./pages/DashboardLayout.jsx";
import DashboardHome from "./pages/DashboardHome.jsx";
import HomeRent from "./pages/HomeRent.jsx";
import ViewRent from "./pages/ViewRent.jsx";
import UserRequests from "./pages/UserRequests.jsx";

export default function App(){
  const token = localStorage.getItem("authToken");
  return (
    <Routes>
      {/* <Route path="/" element={<Navigate to="/login" replace />} /> */}
      <Route
        path="/"
        element={token ? <Navigate to="/owner" replace /> : <Navigate to="/login" replace />}
      />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/owner" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="home-rent" element={<HomeRent />} />
        <Route path="view-rent" element={<ViewRent />} />
        <Route path="user-requests" element={<UserRequests />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
