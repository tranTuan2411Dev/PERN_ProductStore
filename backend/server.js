import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";

// Cấu hình dotenv để đọc file .env
dotenv.config();

// Khởi tạo ứng dụng Express
const app = express();

// Cấu hình middleware bảo mật với Helmet
app.use(helmet());

// Cấu hình middleware ghi nhật ký yêu cầu với Morgan
app.use(morgan("combined"));

// Cấu hình middleware xử lý JSON
app.use(express.json());

// Cấu hình middleware CORS để tránh lỗi CORS ở client
app.use(cors());

// Cấu hình cổng server
const PORT = process.env.PORT || 3000;

// Khởi động server và lắng nghe trên cổng đã cấu hình
app.listen(PORT, () => {
  console.log(`Server đang chạy trên cổng ${PORT}`);
});
