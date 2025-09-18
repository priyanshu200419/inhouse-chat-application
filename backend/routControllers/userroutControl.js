import User from "../modals/userModal.js";
import bcryptjs from "bcryptjs";
import jwtWebToken from "../utils/jwtWebToken.js";
export const userRegister = async (req, res) => {
  try {
    const { fullname, username, email, gender, password, profilepic } =
      req.body;
    const user = await User.findOne({ username, email });
    if (user) {
      return res
        .status(500)
        .send({ success: false, message: "Username or email already exists" });
    }
    const hashPassword = bcryptjs.hashSync(password, 10);
    const profileBoy =
      profilepic ||
      `https://avatar.iran.liara.run/public/boy?username=${username}`;
    const profileGirl =
      profilepic ||
      `https://avatar.iran.liara.run/public/girl?username=${username}`;

    const newUser = new User({
      fullname,
      username,
      email,
      password: hashPassword,
      gender,
      profilepic: gender === "male" ? profileBoy : profileGirl,
    });
    if (newUser) {
      await newUser.save();
      jwtWebToken(newUser._id, res);
    } else {
      res.status(500).send({ success: false, message: "Invalid user data" });
    }
    res
      .status(201)
      .send({
        _id: newUser._id,
        fullname: newUser.fullname,
        username: newUser.username,
        profilepic: newUser.profilepic,
        email: newUser.email,
      });
  } catch (error) {
    res.status(500).send({ success: false, message: error });
    console.log(error);
  }
};
//login user
export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .send({ success: false, message: "User not found, please register" });
    }
    const passwordIsCorrect = bcryptjs.compareSync(
      password,
      user.password || " "
    );
    if (!passwordIsCorrect) {
      return res
        .status(400)
        .send({ success: false, message: "Invalid email or password" });
    }
    jwtWebToken(user._id, res);
    res.status(200).send({
      _id: user._id,
      fullname: user.fullname,
      username: user.username,
      email: user.email,
      profilepic: user.profilepic,
      message: "Login successful",
    });
  } catch (error) {
    res.status(500).send({ success: false, message: error });
    console.log(error);
  }
};

export const userLogout = async (req, res) => {
  try {
    res.cookie("jwt", "", {
      maxAge: 0,
    });
    res.status(200).send({ message: "Logout successful" });
  } catch (error) {
    res.status(500).send({ success: false, message: error });
    console.log(error);
  }
};
