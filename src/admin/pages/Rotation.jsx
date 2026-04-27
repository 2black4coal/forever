import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import useAdminAuth from "../hooks/useAdminAuth";
import "../admin.css";

export default function Rotation() {
  const { headers } = useAdminAuth();

  const [artists, setArtists] = useState([]);
  const [rotation, setRotation] = useState([]);

  const [form, setForm] = useState({
    artist_id: "",
    rotation_date: ""
  });

  const [editingId, setEditingId] = useState(null);

  // Load artists
  const loadArtists = async () => {
    const res = await fetch("/api/admin/artists", { headers });
    setArtists(await res.json());
  };

  // Load rotation entries
  const loadRotation = async () => {
    const res = await fetch("/api/admin/rotation", { headers });
    setRotation(await res.json());
  };

  useEffect(() => {
    loadArtists();
    loadRotation();
  }, []);

  // Create or update rotation entry
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/admin/rotation/${editingId}`
      : "/api/admin/rotation";

    await fetch(url, {
      method,
      headers,
      body: JSON.stringify(form)
    });

    setForm({ artist_id: "", rotation_date: "" });
    setEditingId(null);
    loadRotation();
  };

  // Edit rotation entry
  const startEdit = (entry) => {
    setEditingId(entry.id);
    setForm({
      artist_id: entry.artist_id,
      rotation_date: entry.rotation_date?.split("T")[0] || ""
    });
  };

  // Delete rotation entry
  const deleteEntry = async (id) => {
    if (!window.confirm("Delete this rotation entry?")) return;

    await fetch(`/api/admin/rotation/${id}`, {
      method: "DELETE",
      headers
    });

    loadRotation();
  };

  return (
    <div className="admin-container">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Featured Rotation</h1>

        {/* FORM */}
        <form className="admin-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Rotation Entry" : "Add Rotation Entry"}</h2>

          {/* ARTIST SELECT */}
          <select
            value={form.artist_id}
            onChange={(e) =>
              setForm({ ...form, artist_id: e.target.value })
            }
            required
          >
            <option value="">Select Artist</option>
            {artists.map((artist) => (
              <option key={artist.id} value={artist.id}>
                {artist.name}
              </option>
            ))}
          </select>

          {/* DATE */}
          <input
            type="date"
            value={form.rotation_date}
            onChange={(e) =>
              setForm({ ...form, rotation_date: e.target.value })
            }
            required
          />

          <button type="submit">
            {editingId ? "Update Entry" : "Create Entry"}
          </button>
        </form>

        {/* ROTATION TABLE */}
        <table className="admin-table">
          <thead>
            <tr>
              <th>Artist</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {rotation.map((entry) => {
              const artist = artists.find((a) => a.id === entry.artist_id);

              return (
                <tr key={entry.id}>
                  <td>{artist ? artist.name : "Unknown"}</td>
                  <td>{entry.rotation_date?.split("T")[0]}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(entry)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteEntry(entry.id)}
                      style={{ marginLeft: 10 }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
