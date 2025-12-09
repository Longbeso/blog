import express from "express";
const router = express.Router();
import meController from "../app/controllers/meController.js";

router.get("/stored/courses", meController.getCourses);
router.get("/trash/courses", meController.trashCourses);
export default router;
