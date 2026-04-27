import express from "express";
import pg from "pg";
import adminAuth from "../../middleware/adminAuth.js";

const router = express.Router();
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
});

// GET all rotation entries
router.get("/", adminAuth, async (req, res) => {
  try {
    const result = await pool.query(
      "select * from featured_rotation order by rotation_date desc"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET rotation entries for a specific date
router.get("/date/:rotation_date", adminAuth, async (req, res) => {
  const { rotation_date } = req.params;

  try {
    const result = await pool.query(
      "select * from featured_rotation where rotation_date = $1",
      [rotation_date]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET single rotation entry
router.get("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "select * from featured_rotation where id = $1 limit 1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Rotation entry not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// CREATE rotation entry
router.post("/", adminAuth, async (req, res) => {
  const { artist_id, rotation_date } = req.body;

  try {
    const result = await pool.query( );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// UPDATE rotation entry
router.put("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;
  const { artist_id, rotation_date } = req.body;

  try {
    const result = await pool.query(
      `update featured_rotation
       set artist_id = $1, rotation_date = $2
       where id = $3
       returning *`,
      [artist_id, rotation_date, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE rotation entry
router.delete("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("delete from featured_rotation where id = $1", [id]);
    res.json({ message: "Rotation entry deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
