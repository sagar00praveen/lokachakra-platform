import { Router } from "express";
import { newsController } from "../controllers/newsController";

const router = Router();

router.get("/", newsController.getAll);
router.post("/", newsController.create);

export default router;
