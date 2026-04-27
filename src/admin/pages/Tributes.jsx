import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import useAdminAuth from "../hooks/useAdminAuth";
import "../admin.css";

export default function Tributes() {
  const { headers } = useAdminAuth();

  const [artists, setArtists] = useState([]);
  const [selectedArtist, setSelectedArtist] = useState("");
  const [tributes, setTributes] = useState([]);

  const [form, setForm] = useState({
    tribute_text: "",
    submitted_by: ""
  });

  const [editingId, setEditingId] = useState(null);

  // Load artists
  const loadArtists = async () => {
    const res = await fetch("/api/admin/artists", { headers });
    setArtists(await res.json());
  };

  // Load tributes for selected artist
  const loadTributes = async (artistId) => {
    if (!artistId) return;
    const res = await fetch(`/api/admin/tributes/artist/${artistId}`, { headers });
    setTributes(await res.json());
  };

  useEffect(() => {
    loadArtists();
  }, []);

  useEffect(() => {
    if (selectedArtist) loadTributes(selectedArtist);
  }, [selectedArtist]);

  // Create or update tribute
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/admin/tributes/${editingId}`
      : "/api/admin/tributes";

    await fetch(url, {
      method,
      headers,
      body: JSON.stringify({
        artist_id: selectedArtist,
        ...form
      })
    });

    setForm({ tribute_text: "", submitted_by: "" });
    setEditingId(null);
    loadTributes(selectedArtist);
  };

  // Edit tribute
  const startEdit = (tribute) => {
    setEditingId(tribute.id);
    setForm({
      tribute_text: tribute.tribute_text,
      submitted_by: tribute.submitted_by
    });
  };

  // Delete tribute
  const deleteTribute = async (id) => {
    if (!window.confirm("Delete this tribute?")) return;

    await fetch(`/api/admin/tributes/${id}`, {
      method: "DELETE",
      headers
    });

    loadTributes(selectedArtist);
  };

  return (
    <div className="admin-container">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Tributes</h1>

        {/* ARTIST SELECT */}
        <select
          className="admin-form"
          value={selectedArtist}
          onChange={(e) => setSelectedArtist(e.target.value)}
          style={{ marginBottom: 20 }}
        >
          <option value="">Select Artist</option>
          {artists.map((artist) => (
            <option key={artist.id} value={artist.id}>
              {artist.name}
            </option>
          ))}
        </select>

        {/* FORM */}
        {selectedArtist && (
          <form className="admin-form" onSubmit={handleSubmit}>
            <h2>{editingId ? "Edit Tribute" : "Add Tribute"}</h2>

            <textarea
              placeholder="Tribute text"
              value={form.tribute_text}
              onChange={(e) =>
                setForm({ ...form, tribute_text: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Submitted by"
              value={form.submitted_by}
              onChange={(e) =>
                setForm({ ...form, submitted_by: e.target.value })
              }
            />

            <button type="submit">
              {editingId ? "Update Tribute" : "Create Tribute"}
            </button>
          </form>
        )}

        {/* TRIBUTES TABLE */}
        {selectedArtist && (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Tribute</th>
                <th>Submitted By</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {tributes.map((tribute) => (
                <tr key={tribute.id}>
                  <td>{tribute.tribute_text}</td>
                  <td>{tribute.submitted_by}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(tribute)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTribute(tribute.id)}
                      style={{ marginLeft: 10 }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
