// Import express
const express = require('express'); // CommonJS
const { hostname } = require('os');
const configViewEngine = require('./config/viewEngine');
const webRoutes = require('./routes/web'); // Import các route đã khai báo
const connection = require('./config/database'); // Import kết nối database

require('dotenv').config(); // Load biến môi trường từ file .env

// import express from 'express';   // ES Module (nếu dùng type: "module")

console.log(">> check env : ", process.env);

const app = express();              // Khởi tạo ứng dụng express
const port = process.env.PORT || 8081;                  // Định nghĩa port
const host = process.env.HOST_NAME || 'localhost'; // Định nghĩa hostname (fallback localhost)

// config req.body
app.use(express.json()) // for json
app.use(express.urlencoded({ extended: true })) // for form data



configViewEngine(app); // Cấu hình template engine 

// khai bao route
app.use('/', webRoutes); // Sử dụng các route đã khai báo (bỏ prefix /test)

// Test database connection với async/await
const testDatabaseConnection = async () => {
  try {
    const [results] = await connection.query('SELECT 1 as test');
    console.log("Database connected successfully!");
    console.log("Test query result:", results);
  } catch (err) {
    console.log("Database connection error:", err.message);
  }
};

// Gọi test connection
testDatabaseConnection();



// Lắng nghe server
app.listen(port, host, () => {
  console.log(`Server is running on http://${host}:${port}`);
});
