import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import LandingPage from "./Pages/LandingPage";
import SignUp from "./Pages/SignUp";
import Nav from "./components/Nav";
import Profile from "./components/profile";
import DashboardLayout from "./Pages/DashboardLayout";
import PinSetup from "./components/PinSetup";
import Dashboard from "./Pages/Dashboard";
import Disputes from "./Pages/Disputes";
import Login from "./Pages/Login";
import Transaction from "./Pages/Transaction";
import Verify from "./components/Verify";
import ProtectedRoute from "./auth/ProtectedRoute";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/SignUp" element={<SignUp />} />

        {/* Dashboard with nested routes */}
        {/* Signed-in users only: ProtectedRoute sends everyone else to /Login */}
        <Route
          path="/DashboardLayout"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} /> {/* Default page */}
          <Route path="disputes" element={<Disputes />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="transaction" element={<Transaction />} />
          <Route path="profile" element={<Profile />} />
          <Route path="PinSetup" element={<PinSetup />} />
        </Route>
        <Route path="/PinSetup" element={<ProtectedRoute><PinSetup /></ProtectedRoute>} />
        <Route path="/Login" element={<Login />} />
        <Route path="/LandingPage" element={<LandingPage />} />
        <Route path="/Verify" element={<Verify />} />

      </Routes>
    </div>
  );
};

export default App;
