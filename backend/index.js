import express from "express";
import dotenv from "dotenv";
import dbConnect from "./config/dbConnect.js";
import authUserRouter from "./rout/authUser.js";
import messageRouter from "./rout/messageRout.js";
import userRouter from "./rout/userRout.js";
import cookieParser from "cookie-parser";

const app = express();

dotenv.config();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authUserRouter);
app.use("/api/messages", messageRouter);
app.use("/api/users", userRouter);
app.get("/", (req, res) => {
  res.send("API is running...");
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  dbConnect();
  console.log(`Server is running on port ${PORT}`);
});
