import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import useAdminAuth from "../hooks/useAdminAuth";
import "../admin.css";

export default function Comments() {
  const { headers } = useAdminAuth();

  const [artists, setArtists] = useState([]);
  const [tributes, setTributes] = useState([]);
  const [selectedArtist, setSelectedArtist] = useState("");
  const [selectedTribute, setSelectedTribute] = useState("");

  const [comments, setComments] = useState([]);

  const [form, setForm] = useState({
    comment_text: "",
    commenter_name: ""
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

  // Load comments for selected tribute
  const loadComments = async (tributeId) => {
    if (!tributeId) return;
    const res = await fetch(`/api/admin/comments/tribute/${tributeId}`, { headers });
    setComments(await res.json());
  };

  useEffect(() => {
    loadArtists();
  }, []);

  useEffect(() => {
    if (selectedArtist) {
      setSelectedTribute("");
      loadTributes(selectedArtist);
    }
  }, [selectedArtist]);

  useEffect(() => {
    if (selectedTribute) loadComments(selectedTribute);
  }, [selectedTribute]);

  // Create or update comment
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/admin/comments/${editingId}`
      : "/api/admin/comments";

    await fetch(url, {
      method,
      headers,
      body: JSON.stringify({
        tribute_id: selectedTribute,
        ...form
      })
    });

    setForm({ comment_text: "", commenter_name: "" });
    setEditingId(null);
    loadComments(selectedTribute);
  };

  // Edit comment
  const startEdit = (comment) => {
    setEditingId(comment.id);
    setForm({
      comment_text: comment.comment_text,
      commenter_name: comment.commenter_name
    });
  };

  // Delete comment
  const deleteComment = async (id) => {
    if (!window.confirm("Delete this comment?")) return;

    await fetch(`/api/admin/comments/${id}`, {
      method: "DELETE",
      headers
    });

    loadComments(selectedTribute);
  };

  return (
    <div className="admin-container">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Comments</h1>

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

        {/* TRIBUTE SELECT */}
        {selectedArtist && (
          <select
            className="admin-form"
            value={selectedTribute}
            onChange={(e) => setSelectedTribute(e.target.value)}
            style={{ marginBottom: 20 }}
          >
            <option value="">Select Tribute</option>
            {tributes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.tribute_text.slice(0, 40)}...
              </option>
            ))}
          </select>
        )}

        {/* FORM */}
        {selectedTribute && (
          <form className="admin-form" onSubmit={handleSubmit}>
            <h2>{editingId ? "Edit Comment" : "Add Comment"}</h2>

            <textarea
              placeholder="Comment text"
              value={form.comment_text}
              onChange={(e) =>
                setForm({ ...form, comment_text: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Commenter name"
              value={form.commenter_name}
              onChange={(e) =>
                setForm({ ...form, commenter_name: e.target.value })
              }
            />

            <button type="submit">
              {editingId ? "Update Comment" : "Create Comment"}
            </button>
          </form>
        )}

        {/* COMMENTS TABLE */}
        {selectedTribute && (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Comment</th>
                <th>Commenter</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {comments.map((comment) => (
                <tr key={comment.id}>
                  <td>{comment.comment_text}</td>
                  <td>{comment.commenter_name}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(comment)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteComment(comment.id)}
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
