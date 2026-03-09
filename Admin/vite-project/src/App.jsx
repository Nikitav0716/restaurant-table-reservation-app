import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Components/login.jsx";
import Sidebar from "./Components/Sidebar.jsx";

import AddMenu from "./pages/AddMenu";
import ListMenu from "./pages/ListMenu";
import Reservations from "./pages/Reservations";

// Use empty string so API calls go through Vite proxy to localhost:4000
export const backendUrl = "";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    localStorage.setItem("token", token);
  }, [token]);

  if (!token) {
    return <Login setToken={setToken} />;
  }

  return (
    <BrowserRouter>
      <div className="flex min-h-screen">

        <Sidebar setToken={setToken} />

        <div className="flex-1 p-8 bg-gray-100">
          <Routes>
            <Route path="/" element={<h1 className="text-3xl font-bold">Admin Dashboard</h1>} />
            <Route path="/add-menu" element={<AddMenu />} />
            <Route path="/menu-list" element={<ListMenu />} />
            <Route path="/reservations" element={<Reservations />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;