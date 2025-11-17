import express from "express";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", protect, adminOnly, upload.single("image"), async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload_stream(
      { folder: "handmade_products" },
      (err, cloudinaryRes) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json({ url: cloudinaryRes.secure_url });
      }
    );

    result.end(req.file.buffer);
  } catch {
    res.status(500).json({ message: "Upload failed" });
  }
});

export default router;
