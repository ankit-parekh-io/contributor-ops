import { Router } from "express";
import { getUsageSnapshot } from "../billing.js";
const router = Router();

router.get("/usage", async (_req, res, next) => {
  try {
    res.json(await getUsageSnapshot());
  } catch (error) {
    next(error);
  }
});

export default router;
