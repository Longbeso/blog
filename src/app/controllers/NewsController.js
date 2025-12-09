class NewsController {
  // [GET] /news
  index(req, res) {
    res.render("news");
  }

  // [GET] /news/tinMoi
  // [GET] /news/:slug  slug là những cái như tin-moi-hom-nay học_node ... dạng như vầy
  tinMoiNe(req, res) {
    res.render("tinMoi");
  }
}
// xuất ra một đối tượng (instance)
export default new NewsController();
