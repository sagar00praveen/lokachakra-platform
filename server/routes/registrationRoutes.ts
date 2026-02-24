import { Router } from "express";
import { registrationController } from "../controllers/registrationController";

const router = Router();

router.post("/rtw", registrationController.create);
router.get("/rtw", registrationController.getAll);

router.post("/ecosystem", registrationController.createEcosystem);
router.get("/ecosystem", registrationController.getAllEcosystem);

export default router;
