import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

const isLogin = (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    if (!token)
      return res
        .status(500)
        .send({ success: false, message: "User Unauthorised" });

    const decode = jwt.verify(token, process.env.JWT_SECRET);
    if (!decode)
      return res
        .status(500)
        .send({ success: false, message: "User Unauthorise - Invalid Token" });
    const user = user.findById(decode.userId).select("-password");
    if (!user)
      return res
        .status(500)
        .send({ success: false, message: "User Unauthorised - No User Found" });
    req.user = user;
    next();
  } catch (error) {
    console.log(`Error in isLogin middleware: ${error.message}`);
    res.status(500).send({
      success: false,
      message: error,
    });
  }
};

export default isLogin;
