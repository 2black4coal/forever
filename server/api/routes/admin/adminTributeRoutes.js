import express from "express";
import pg from "pg";
import adminAuth from "../../middleware/adminAuth.js";

const router = express.Router();
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
});

// GET all tributes for an artist
router.get("/artist/:artist_id", adminAuth, async (req, res) => {
  const { artist_id } = req.params;

  try {
    const result = await pool.query(
      "select * from tributes where artist_id = $1 order by created_at desc",
      [artist_id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET single tribute by ID
router.get("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "select * from tributes where id = $1 limit 1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Tribute not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// CREATE tribute
router.post("/", adminAuth, async (req, res) => {
  const { artist_id, tribute_text, submitted_by } = req.body;

  try {
    const result = await pool.query(
      `insert into tributes (artist_id, tribute_text, submitted_by)
       values ($1, $2, $3)
       returning *`,
      [artist_id, tribute_text, submitted_by]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// UPDATE tribute
router.put("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;
  const { tribute_text, submitted_by } = req.body;

  try {
    const result = await pool.query(
      `update tributes
       set tribute_text = $1, submitted_by = $2
       where id = $3
       returning *`,
      [tribute_text, submitted_by, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE tribute
router.delete("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("delete from tributes where id = $1", [id]);
    res.json({ message: "Tribute deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
