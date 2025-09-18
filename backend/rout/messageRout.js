import express from "express";

import { sendMessage } from "../routControllers/messageroutControl";
import isLogin from "../middleware/isLogin.js";
const router = express.Router();
router.post("/send/:id", isLogin, sendMessage);

router.get("/:id", isLogin, getMessage);
