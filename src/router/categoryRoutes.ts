import {Router} from "express";
import {authMiddleware} from "../middleware/authMiddleware";
import CategoryController from "../controllers/CategoryController";

const router = Router();

router.post("/", authMiddleware, CategoryController.create);
router.get("/", authMiddleware, CategoryController.findAll);
router.get("/:id", authMiddleware, CategoryController.findOne);
router.put("/:id", authMiddleware, CategoryController.update);
router.delete("/:id", authMiddleware, CategoryController.remove);

export default router;