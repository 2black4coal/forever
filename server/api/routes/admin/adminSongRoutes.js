import express from "express";
import pg from "pg";
import adminAuth from "../../middleware/adminAuth.js";

const router = express.Router();
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
});

// GET all songs for an artist
router.get("/:artist_id", adminAuth, async (req, res) => {
  const { artist_id } = req.params;

  try {
    const result = await pool.query(
      "select * from songs where artist_id = $1 order by created_at desc",
      [artist_id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});
// GET single song
router.get("/song/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query("select * from songs where id = $1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Song not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// CREATE song
router.post("/", adminAuth, async (req, res) => {
  const { artist_id, title, album, release_year } = req.body;

  try {
    const result = await pool.query(
      `insert into songs (artist_id, title, album, release_year)
       values ($1, $2, $3, $4)
       returning *`,
      [artist_id, title, album, release_year]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// UPDATE song
router.put("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;
  const { title, album, release_year } = req.body;

  try {
    const result = await pool.query(
      `update songs
       set title = $1, album = $2, release_year = $3
       where id = $4
       returning *`,
      [title, album, release_year, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE song
router.delete("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("delete from songs where id = $1", [id]);
    res.json({ message: "Song deleted" }); 
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
