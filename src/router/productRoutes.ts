import {Router} from "express";
import {authMiddleware} from "../middleware/authMiddleware";
import ProductController from "../controllers/ProductController";

const router = Router();

router.post("/", authMiddleware, ProductController.create);
router.get("/", authMiddleware, ProductController.findAll);
router.get("/:id", authMiddleware, ProductController.findOne);
router.put("/:id", authMiddleware, ProductController.update);
router.delete("/:id", authMiddleware, ProductController.remove);

export default router;