import express from "express";
import pg from "pg";
import adminAuth from "../../middleware/adminAuth.js";

const router = express.Router();
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
});

// GET all events for an artist
router.get("/artist/:artist_id", adminAuth, async (req, res) => {
  const { artist_id } = req.params;

  try {
    const result = await pool.query(
      "select * from events where artist_id = $1 order by event_date desc",
      [artist_id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET single event
router.get("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "select * from events where id = $1 limit 1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Event not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// CREATE event
router.post("/", adminAuth, async (req, res) => {
  const { artist_id, title, description, event_date } = req.body;

  try {
    const result = await pool.query(
      `insert into events (artist_id, title, description, event_date)
       values ($1, $2, $3, $4)
       returning *`,
      [artist_id, title, description, event_date]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// UPDATE event
router.put("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;
  const { title, description, event_date } = req.body;

  try {
    const result = await pool.query(
      `update events
       set title = $1, description = $2, event_date = $3
       where id = $4
       returning *`,
      [title, description, event_date, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE event
router.delete("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("delete from events where id = $1", [id]);
    res.json({ message: "Event deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
