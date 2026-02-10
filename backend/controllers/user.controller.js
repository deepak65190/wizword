const userModel = require("../models/user.model");
const isValidEmail = require("../utils/emailValidationj");
const bcrypt = require("bcrypt");
const jwtToken= require("jsonwebtoken");
const secretKey = process.env.SECRET_KEY;

const register = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }
    bcrypt.hash(password, 10, async (err, hash) => {
      if (err) {
        return res.status(500).json({ message: "Something went wrong" });
      }
      const user = new userModel({ email, password: hash });
      await user.save();
      res.status(201).json({
        message: "User registered successfully",
        user: { email: user.email },
      });
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwtToken.sign(
      { userId: user._id },
      secretKey,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      user: { email: user.email, id: user._id },
      authToken: token,
    });

  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};


const logout = (req, res) => {
  res.status(200).json({ message: "Logged out successfully" });
};

module.exports = { register, login, logout };
