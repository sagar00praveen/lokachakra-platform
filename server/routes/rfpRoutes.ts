import { Router } from "express";
import { rfpController } from "../controllers/rfpController";

const router = Router();

router.get("/", rfpController.getAll);
router.post("/", rfpController.create);

export default router;
