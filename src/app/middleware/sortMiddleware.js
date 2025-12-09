export default function sortMiddleware(req, res, next) {
  // res.locals là một object rỗng ta tự định nghĩa giá trị cho nó
  // thêm cho nó một property tên _sort
  res.locals._sort = {
    enabled: false,
    type: "default",
  };
  if ("_sort" in req.query) {
    res.locals._sort.enabled = true;
    res.locals._sort.type = req.query.type;
    res.locals._sort.column = req.query.column;
  }
  next();
}
