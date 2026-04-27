import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import useAdminAuth from "../hooks/useAdminAuth";
import "../admin.css";

export default function Artists() {
  const { headers } = useAdminAuth();
  const [artists, setArtists] = useState([]);
  const [form, setForm] = useState({ name: "", bio: "", image_url: "" });
  const [editingId, setEditingId] = useState(null);

  const loadArtists = async () => {
    const res = await fetch("/api/admin/artists", { headers });
    setArtists(await res.json());
  };

  useEffect(() => {
    loadArtists();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/admin/artists/${editingId}`
      : "/api/admin/artists";

    await fetch(url, {
      method,
      headers,
      body: JSON.stringify(form),
    });

    setForm({ name: "", bio: "", image_url: "" });
    setEditingId(null);
    loadArtists();
  };

  const startEdit = (artist) => {
    setEditingId(artist.id);
    setForm({
      name: artist.name,
      bio: artist.bio,
      image_url: artist.image_url,
    });
  };

  const deleteArtist = async (id) => {
    if (!window.confirm("Delete this artist")) return;

    await fetch(`/api/admin/artists/${id}`, {
      method: "DELETE",
      headers,
    });

    loadArtists();
  };

  return (
    <div className="admin-container">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Artists</h1>

        <form className="admin-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Artist" : "Add Artist"}</h2>

          <input
            type="text"
            placeholder="Artist Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <textarea
            placeholder="Artist Bio"
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="Image URL"
            value={form.image_url}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          />

          <button type="submit">
            {editingId ? "Update Artist" : "Create Artist"}
          </button>
        </form>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Bio</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {artists.map((artist) => (
              <tr key={artist.id}>
                <td>{artist.name}</td>
                <td>{artist.bio}</td>
                <td>
                  {artist.image_url ? (
                    <img
                      src={artist.image_url}
                      width="80"
                      style={{ borderRadius: 6 }}
                    />
                  ) : (
                    "No Image"
                  )}
                </td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => startEdit(artist)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteArtist(artist.id)}
                    style={{ marginLeft: 10 }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
