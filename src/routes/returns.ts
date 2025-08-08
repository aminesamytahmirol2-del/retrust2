import express from "express";
import { createReturn, getReturns } from "../controllers/returnsController";

const router = express.Router();

// POST /api/returns
router.post("/", createReturn);

// GET /api/returns
router.get("/", getReturns);

export default router;
