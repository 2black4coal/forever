import { Link } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <div style={{
      width: 220,
      background: "#111",
      color: "#fff",
      height: "100vh",
      padding: 20
    }}>
      <h2>Admin</h2>

      <nav style={{ marginTop: 20 }}>
        <p><Link to="/admin/artists">Artists</Link></p>
        <p><Link to="/admin/songs">Songs</Link></p>
        <p><Link to="/admin/tributes">Tributes</Link></p>
        <p><Link to="/admin/comments">Comments</Link></p>
        <p><Link to="/admin/events">Events</Link></p>
        <p><Link to="/admin/rotation">Rotation</Link></p>
      </nav>
    </div>
  );
}
