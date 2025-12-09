// mỗi một collection thì cần một model tương ứng

import mongoose from "mongoose";

import slug from "mongoose-slug-updater";
mongoose.plugin(slug);
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

import mongooseDelete from "mongoose-delete";
// Schema ==> Định nghĩa cấu trúc dữ liệu (các trường, kiểu dữ liệu, ràng buộc)

const Course = new Schema(
  {
    //   name: { type: String, default: " " },
    name: { type: String, required: true },
    description: { type: String, required: true },
    img: { type: String },
    videoId: { type: String, required: true },
    level: { type: String },
    slug: { type: String, slug: "name", unique: true },
    // unique : true để tránh tạo 2 slug giống nhau
  },
  { timestamps: true } // thời gian lưu và thời gian được update
);
// thêm thư viện tạo slub tự động
Course.plugin(mongooseDelete, {
  deletedAt: true, // thêm trường deletedAt
  overrideMethods: "all", // tự động ẩn record đã xoá
});

// export model
// export default mongoose.model('ModelName', mySchema);
export default mongoose.model("Course", Course);
// export ra một model , thực chất là một class có thể gọi hàm static

// truyền vào ModelName: "Course" nó sẽ tìm hoặc tạo collection courses (tự chuyển sang dạng viết thường) trong database
