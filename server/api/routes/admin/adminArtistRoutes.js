import express from "express";
import pg from "pg";
import adminAuth from "../../middleware/adminAuth.js";

const router = express.Router();
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
});

// GET all artists
router.get("/", adminAuth, async (req, res) => {
  try {
    const result = await pool.query("select * from artists order by created_at desc");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});
// GET single artist
router.get("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query("select * from artists where id = $1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Artist not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// CREATE artist
router.post("/", adminAuth, async (req, res) => {
  const { name, bio, image_url } = req.body;

  try {
    const result = await pool.query(
      `insert into artists (name, bio, image_url)
       values ($1, $2, $3)
       returning *`,
      [name, bio, image_url]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// UPDATE artist
router.put("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;
  const { name, bio, image_url } = req.body;

  try {
    const result = await pool.query(
      `update artists
       set name = $1, bio = $2, image_url = $3
       where id = $4
       returning *`,
      [name, bio, image_url, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE artist
router.delete("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("delete from artists where id = $1", [id]);
    res.json({ message: "Artist deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
