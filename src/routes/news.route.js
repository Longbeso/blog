import express from "express";
const router = express.Router();
import newsController from "../app/controllers/NewsController.js";

router.get("/:slug", newsController.tinMoiNe);
router.get("/", newsController.index);
// "/"" ở đây là root của router, tức /news trên website.

// "/tinMoi" ở đây là con đường dẫn so với router, tức /news/tinMoi trên website.

// ==> /news/tinMoi sẽ gọi newsController.tinMoi thay vì index
export default router;
