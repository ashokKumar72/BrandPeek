// routes/test.js
import express from "express";
const router = express.Router();

router.get("/dummy", (req, res) => {
  res.json({
    status: "success",
    message: "Backend connected successfully",
    data: { title: "Sample Product", price: 100 }
  });
});

export default router;
