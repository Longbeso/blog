import express from "express";
const router = express.Router();

import coursesController from "../app/controllers/courseController.js";

// cái dưới đây là middleware dùng riêng
router.get(
  "/create",
  function (req, res, next) {
    if (req.query.auth === "author") {
      return next();
    }
    return res.status(403).json({ message: "Không có quyền hạng fen ơi" });
  },
  coursesController.create
);
router.post("/handle-form-actions", coursesController.handleForm);
router.get("/:id/edit", coursesController.edit);
router.patch("/:id/restore", coursesController.restoredCourses);
router.put("/:id", coursesController.update);
router.delete("/:id", coursesController.delete);
router.delete("/:id/force", coursesController.forceDelete); // xoa vinh vien
router.post("/store", coursesController.store);
router.get("/:slug", coursesController.show);

export default router;
