import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import useAdminAuth from "../hooks/useAdminAuth";
import "../admin.css";

export default function Songs() {
  const { headers } = useAdminAuth();

  const [artists, setArtists] = useState([]);
  const [selectedArtist, setSelectedArtist] = useState("");
  const [songs, setSongs] = useState([]);

  const [form, setForm] = useState({
    title: "",
    album: "",
    release_year: ""
  });

  const [editingId, setEditingId] = useState(null);

  // Load artists
  const loadArtists = async () => {
    const res = await fetch("/api/admin/artists", { headers });
    setArtists(await res.json());
  };

  // Load songs for selected artist
  const loadSongs = async (artistId) => {
    if (!artistId) return;
    const res = await fetch(`/api/admin/songs/${artistId}`, { headers });
    setSongs(await res.json());
  };

  useEffect(() => {
    loadArtists();
  }, []);

  useEffect(() => {
    if (selectedArtist) loadSongs(selectedArtist);
  }, [selectedArtist]);

  // Create or update song
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/admin/songs/${editingId}`
      : "/api/admin/songs";

    await fetch(url, {
      method,
      headers,
      body: JSON.stringify({
        artist_id: selectedArtist,
        ...form
      })
    });

    setForm({ title: "", album: "", release_year: "" });
    setEditingId(null);
    loadSongs(selectedArtist);
  };

  // Edit
  const startEdit = (song) => {
    setEditingId(song.id);
    setForm({
      title: song.title,
      album: song.album,
      release_year: song.release_year
    });
  };

  // Delete
  const deleteSong = async (id) => {
    if (!window.confirm("Delete this song?")) return;

    await fetch(`/api/admin/songs/${id}`, {
      method: "DELETE",
      headers
    });

    loadSongs(selectedArtist);
  };

  return (
    <div className="admin-container">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Songs</h1>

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
            <h2>{editingId ? "Edit Song" : "Add Song"}</h2>

            <input
              type="text"
              placeholder="Song Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />

            <input
              type="text"
              placeholder="Album"
              value={form.album}
              onChange={(e) => setForm({ ...form, album: e.target.value })}
            />

            <input
              type="number"
              placeholder="Release Year"
              value={form.release_year}
              onChange={(e) =>
                setForm({ ...form, release_year: e.target.value })
              }
            />

            <button type="submit">
              {editingId ? "Update Song" : "Create Song"}
            </button>
          </form>
        )}

        {/* SONGS TABLE */}
        {selectedArtist && (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Album</th>
                <th>Release Year</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {songs.map((song) => (
                <tr key={song.id}>
                  <td>{song.title}</td>
                  <td>{song.album}</td>
                  <td>{song.release_year}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(song)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteSong(song.id)}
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
