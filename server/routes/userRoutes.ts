import { Router } from "express";
import { userController } from "../controllers/userController";
import { auth } from "../middleware/auth";

const router = Router();

router.get("/", auth, userController.getUsers);
router.post("/", auth, userController.createUser);

export default router;
