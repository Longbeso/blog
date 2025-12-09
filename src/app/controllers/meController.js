import Course from "../models/Course.js";

function getCourses(req, res) {
  // số khóa học có trong thùng rác

  Promise.all([Course.countDocumentsDeleted(), Course.find({}).lean()]).then(
    ([deletedCount, Courses]) => {
      res.render("me/stored-course", { deletedCount, Courses });
    }
  );
}

function trashCourses(req, res) {
  Course.findDeleted({})
    .lean()
    .then(function (Courses) {
      res.render("me/trash-Course", { Courses });
    });
}
export default { getCourses: getCourses, trashCourses: trashCourses };
