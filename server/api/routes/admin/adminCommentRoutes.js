import express from "express";
import pg from "pg";
import adminAuth from "../../middleware/adminAuth.js";

const router = express.Router();
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
});

// GET all comments for a tribute
router.get("/tribute/:tribute_id", adminAuth, async (req, res) => {
  const { tribute_id } = req.params;

  try {
    const result = await pool.query(
      "select * from comments where tribute_id = $1 order by created_at desc",
      [tribute_id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET single comment
router.get("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "select * from comments where id = $1 limit 1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Comment not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// CREATE comment
router.post("/", adminAuth, async (req, res) => {
  const { tribute_id, comment_text, commenter_name } = req.body;

  try {
    const result = await pool.query(
      `insert into comments (tribute_id, comment_text, commenter_name)
       values ($1, $2, $3)
       returning *`,
      [tribute_id, comment_text, commenter_name]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// UPDATE comment
router.put("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;
  const { comment_text, commenter_name } = req.body;

  try {
    const result = await pool.query(
      `update comments
       set comment_text = $1, commenter_name = $2
       where id = $3
       returning *`,
      [comment_text, commenter_name, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE comment
router.delete("/:id", adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("delete from comments where id = $1", [id]);
    res.json({ message: "Comment deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
