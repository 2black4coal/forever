import adminAuthRoutes from "./api/routes/admin/adminAuthRoutes.js";
import adminAuth from "./api/middleware/adminAuth.js";
import adminArtistRoutes from "./api/routes/admin/adminArtistRoutes.js";
import adminSongRoutes from "./api/routes/admin/adminSongRoutes.js";
import adminTributeRoutes from "./api/routes/admin/adminTributeRoutes.js";
import adminCommentRoutes from "./api/routes/admin/adminCommentRoutes.js";
import adminEventRoutes from "./api/routes/admin/adminEventRoutes.js";
import adminRotationRoutes from "./api/routes/admin/adminRotationRoutes.js";

app.use("/api/admin/rotation", adminRotationRoutes);

app.use("/api/admin/events", adminEventRoutes);

app.use("/api/admin/comments", adminCommentRoutes);

app.use("/api/admin/tributes", adminTributeRoutes);


app.use("/api/admin/songs", adminSongRoutes);

app.use("/api/admin/artists", adminArtistRoutes);






app.use("/api/admin", adminAuthRoutes);
app.get("/api/admin/secure-data", adminAuth, (req, res) => {
  res.json({ message: "Admin access confirmed" });
});
