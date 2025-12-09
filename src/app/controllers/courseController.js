import Course from "../models/Course.js"; // model

// [GET] /courses/:slug
function show(req, res) {
  Course.findOne({ slug: req.params.slug })
    .lean()
    .then(function (course) {
      res.render("courses/show.hbs", { course });
    });
}
// [GET] /courses/create
function create(req, res) {
  res.render("courses/create");
}

// [POST] /courses/store
// nơi lưu dữ liệu còn create là nơi nhận dữ liệu
function store(req, res) {
  // req.body là dữ liệu nhận được từ form với phương thức post
  const course = new Course(req.body);
  course
    .save()
    .then(() => {
      res.redirect("/"); // điều hướng trang (về trang home)
    })
    .catch((err) => {});
}

// [GET] /courses/:id/edit

function edit(req, res) {
  Course.findById(req.params.id)
    .lean()
    .then(function (course) {
      res.render("courses/edit", { course });
    });
}

// [PUT] /courses/:id

function update(req, res) {
  // sửa document với trường _id = req.params.id và sửa những trường trong req.body
  Course.updateOne({ _id: req.params.id }, req.body)
    .then(function () {
      {
        res.redirect("/me/stored/courses");
      }
    })
    .catch((err) => res.send("Loi"));
}

function deleteCourse(req, res) {
  Course.delete({ _id: req.params.id }).then(function () {
    res.redirect("/me/stored/courses");
  });
}

function forceDelete(req, res) {
  Course.deleteOne({ _id: req.params.id }).then(function () {
    res.redirect("/me/trash/courses");
  });
}

function restoredCourses(req, res) {
  Course.restore({ _id: req.params.id }).then(function () {
    res.redirect("/me/trash/courses");
  });
}

function handleForm(req, res) {
  switch (req.body.action) {
    case "delete":
      Course.delete({
        _id: {
          $in: Array.isArray(req.body["courseIds[]"])
            ? req.body["courseIds[]"]
            : [req.body["courseIds[]"]], // ép string → array
        },
      })
        .then(() => res.redirect("/me/stored/courses"))
        .catch((err) => {
          console.error(err);
          res.status(500).send("Delete failed");
        });
      break;
    default:
      res.json({ messge: "action is invalid" });
  }
}
export default {
  show: show,
  create: create,
  store: store,
  edit: edit,
  update: update,
  delete: deleteCourse,
  restoredCourses: restoredCourses,
  forceDelete: forceDelete,
  handleForm: handleForm,
};
