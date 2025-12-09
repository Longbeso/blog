import newsRouter from "./news.route.js";
import siteRouter from "./site.route.js";
import courseRouter from "./course.route.js";
import meRouter from "./me.route.js";
// path sẽ đọc từ trên xuống

function route(app) {
  // tuyến đường http://localhost:3000/trang-chu sau đấu / sẽ thay đổi tùy vào định nghĩa của mình
  // bất kỳ request nào bắt đầu bằng /news sẽ được chuyển vào newsRouter
  app.use("/news", newsRouter);
  // use : GET POST ...
  // site route chứa trang home trang search

  app.use("/courses", courseRouter);

  app.use("/me", meRouter);

  app.use("/", siteRouter);
}

export default route;
