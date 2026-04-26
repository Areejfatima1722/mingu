"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="flex min-h-screen">
      <div className="w-60 bg-gray-800 text-white p-4">
        <button onClick={() => setPage("dashboard")}>Dashboard</button>
        <button onClick={() => setPage("users")}>Users</button>
        <button onClick={() => setPage("settings")}>Settings</button>
      </div>

      <div className="flex-1 p-6">
        {page === "dashboard" && <h1>Dashboard</h1>}
        {page === "users" && <h1>Users List</h1>}
        {page === "settings" && <h1>Settings</h1>}
      </div>
    </div>
  );
}