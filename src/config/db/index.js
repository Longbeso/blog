import mongoose from "mongoose";
// Mongoose giúp bạn định nghĩa cấu trúc dữ liệu (Schema) giống như một bản thiết kế (blueprint) cho mỗi collection.
// Mongoose chính là cách thay thế (và nâng cấp) cho cách kết nối và thao tác với MongoDB truyền thống bằng MongoDB Driver gốc.

// hàm connect mongoDb
async function connect() {
  try {
    await mongoose.connect("mongodb://localhost:/f8_education_dev");
    console.log("connect successfully");
  } catch (error) {
    console.log("connect failure" + error);
  }
}

export default { connect }; // trả về một object chứa method connect
