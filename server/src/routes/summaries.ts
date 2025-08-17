import { Router } from "express";
import {
  createSummary,
  updateSummary,
  shareSummary,
} from "../controllers/summaries";

const router = Router();

router.post("/", createSummary);
router.put("/:id", updateSummary);
router.post("/:id/share", shareSummary);

export default router;
