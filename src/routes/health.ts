import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ status: "ok", message: "ReTrust API working 🚀" });
});

export default router;
