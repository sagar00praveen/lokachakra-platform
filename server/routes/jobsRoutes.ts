import { Router } from "express";
import { jobsController } from "../controllers/jobsController";

const router = Router();

router.get("/", jobsController.getAll);
router.post("/", jobsController.create);

export default router;
