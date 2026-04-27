import { Link } from "react-router-dom";
import "../admin.css";

export default function AdminSidebar() {
  return (
    <div className="admin-sidebar">
      <h2>Admin</h2>

      <nav>
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/artists">Artists</Link>
        <Link to="/admin/songs">Songs</Link>
        <Link to="/admin/tributes">Tributes</Link>
        <Link to="/admin/comments">Comments</Link>
        <Link to="/admin/events">Events</Link>
        <Link to="/admin/rotation">Rotation</Link>
      </nav>

      <button
        onClick={() => {
          localStorage.removeItem("admin_token");
          window.location.href = "/admin/login";
        }}
      >
        Logout
      </button>
    </div>
  );
}
