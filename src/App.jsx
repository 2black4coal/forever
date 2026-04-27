import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Songs from "./pages/Songs";
import Tribute from "./pages/Tribute";

// ADMIN
import Login from "./admin/pages/Login";
import Dashboard from "./admin/pages/Dashboard";

import Artists from "./admin/pages/Artists";
import AdminSongs from "./admin/pages/Songs";
import AdminTributes from "./admin/pages/Tributes";
import AdminComments from "./admin/pages/Comments";
import AdminEvents from "./admin/pages/Events";
import AdminRotation from "./admin/pages/Rotation";

import ProtectedRoute from "./admin/components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/songs" element={<Songs />} />
        <Route path="/tribute" element={<Tribute />} />

        {/* ADMIN LOGIN (public) */}
        <Route path="/admin/login" element={<Login />} />

        {/* ADMIN PROTECTED ROUTES */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/artists"
          element={
            <ProtectedRoute>
              <Artists />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/songs"
          element={
            <ProtectedRoute>
              <AdminSongs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/tributes"
          element={
            <ProtectedRoute>
              <AdminTributes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/comments"
          element={
            <ProtectedRoute>
              <AdminComments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/events"
          element={
            <ProtectedRoute>
              <AdminEvents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/rotation"
          element={
            <ProtectedRoute>
              <AdminRotation />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}
