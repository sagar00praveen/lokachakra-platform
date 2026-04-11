import { Router } from "express";
import { hackathonController } from "../controllers/hackathonController";

const router = Router();

router.get("/", hackathonController.getAll);
router.post("/", hackathonController.create);

export default router;
