const express = require("express");
const app = express();
const port = 3000;

// tuyến đường http://localhost:3000/trang-chu sau đấu / sẽ thay đổi tùy vào định nghĩa của mình
app.get("/", (req, res) => {
  res.send("Hello World!sss");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
