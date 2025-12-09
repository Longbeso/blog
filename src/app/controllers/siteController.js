import Course from "../models/Course.js";

class siteController {
  // [GET] /news
  home(req, res) {
    // chọc vào model để lấy dữ liệu từ database
    Course.find({})
      .lean()
      // lean là một method của mongoose query : .lean() là một phương thức để chuyển đổi kết quả truy vấn từ dạng Mongoose Document sang dạng JavaScript plain object. Việc này giúp tối ưu hóa hiệu suất và giảm bớt tài nguyên
      // Mongoose trả về plain JavaScript object bình thường, không có prototype Mongoose
      //Các property name, discription bây giờ trở thành own property → Handlebars truy cập thoải mái
      .then(function (courses) {
        res.render("home", { courses }); // <=> courses: courses
      })
      .catch(function (error) {
        res.json("error");
      });
    // res.render("home");
  }

  // [GET] /news/tinMoi
  // [GET] /news/:slug  slug là những cái như tin-moi-hom-nay học_node ... dạng như vầy
  search(req, res) {
    res.render("search", { test: "test cách truyen 1" });
  }
}

// xuất ra một đối tượng (instance)
export default new siteController();
