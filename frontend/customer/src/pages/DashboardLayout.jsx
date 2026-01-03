import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";

export default function DashboardLayout(){
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-3 lg:col-span-3">
            <Sidebar />
          </div>
          <div className="col-span-12 md:col-span-9 lg:col-span-9 space-y-6">
            <header className="card">
              <h1 className="heading text-2xl" style={{ color: '#dc2626' }}>Owner Dashboard</h1>
              <p className="subtle mt-1">Clear, high-contrast UI with readable text.</p>
            </header>
            <main className="space-y-6">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}
