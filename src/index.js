import path from "path";
import express from "express";
import { engine } from "express-handlebars";
import morgan from "morgan";
const app = express();
const port = 3000;
import { fileURLToPath } from "url";
import { dirname } from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// import middleware
import sortMiddleware from "./app/middleware/sortMiddleware.js";

// method override
import methodOverride from "method-override";
app.use(methodOverride("_method"));

// D:\code_naykia\laptrinhweb\Node_Js\blog\src
app.use(express.static(path.join(__dirname, "public")));
// ====> mấy cái app.use xomg bên trong là một cái hàm , nó là middleware dùng cho toàn bộ
app.use(express.urlencoded()); // chỉ dùng với form thôi
app.use(express.json()); // dùng với fetch

app.use(sortMiddleware);
// mongoDb
import db from "./config/db/index.js";
// db nhận lại một đối tượng do mình export bên file db

// connect to db
db.connect();

// HTTP logger
app.use(morgan("combined"));

// // templete engine
app.engine(
  ".hbs",
  engine({
    extname: ".hbs",
    // tạo những hàm để dùng bên html
    helpers: {
      sum: function (a, b) {
        return a + b;
      },
    },
  })
);
app.set("view engine", ".hbs");

// set cái đường dẫn trong template engine
app.set("views", path.join(__dirname, "resources", "views"));

import route from "./routes/index.route.js";

// route ở đây là một hàm import ra từ link kía
// route init
route(app);

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});
