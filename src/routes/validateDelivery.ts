// src/routes/validateDelivery.ts

import { Router } from "express";
import { validateDelivery } from "../controllers/validateDelivery";

const router = Router();

router.post("/", validateDelivery);

export default router;
