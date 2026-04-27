import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import useAdminAuth from "../hooks/useAdminAuth";
import "../admin.css";

export default function Events() {
  const { headers } = useAdminAuth();

  const [artists, setArtists] = useState([]);
  const [selectedArtist, setSelectedArtist] = useState("");
  const [events, setEvents] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    event_date: ""
  });

  const [editingId, setEditingId] = useState(null);

  // Load artists
  const loadArtists = async () => {
    const res = await fetch("/api/admin/artists", { headers });
    setArtists(await res.json());
  };

  // Load events for selected artist
  const loadEvents = async (artistId) => {
    if (!artistId) return;
    const res = await fetch(`/api/admin/events/artist/${artistId}`, { headers });
    setEvents(await res.json());
  };

  useEffect(() => {
    loadArtists();
  }, []);

  useEffect(() => {
    if (selectedArtist) loadEvents(selectedArtist);
  }, [selectedArtist]);

  // Create or update event
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/admin/events/${editingId}`
      : "/api/admin/events";

    await fetch(url, {
      method,
      headers,
      body: JSON.stringify({
        artist_id: selectedArtist,
        ...form
      })
    });

    setForm({ title: "", description: "", event_date: "" });
    setEditingId(null);
    loadEvents(selectedArtist);
  };

  // Edit event
  const startEdit = (event) => {
    setEditingId(event.id);
    setForm({
      title: event.title,
      description: event.description,
      event_date: event.event_date?.split("T")[0] || ""
    });
  };

  // Delete event
  const deleteEvent = async (id) => {
    if (!window.confirm("Delete this event?")) return;

    await fetch(`/api/admin/events/${id}`, {
      method: "DELETE",
      headers
    });

    loadEvents(selectedArtist);
  };

  return (
    <div className="admin-container">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Events</h1>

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
            <h2>{editingId ? "Edit Event" : "Add Event"}</h2>

            <input
              type="text"
              placeholder="Event Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />

            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <input
              type="date"
              value={form.event_date}
              onChange={(e) =>
                setForm({ ...form, event_date: e.target.value })
              }
              required
            />

            <button type="submit">
              {editingId ? "Update Event" : "Create Event"}
            </button>
          </form>
        )}

        {/* EVENTS TABLE */}
        {selectedArtist && (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {events.map((event) => (
                <tr key={event.id}>
                  <td>{event.title}</td>
                  <td>{event.description}</td>
                  <td>{event.event_date?.split("T")[0]}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(event)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteEvent(event.id)}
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
