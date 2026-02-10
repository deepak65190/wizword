const express = require("express");
const profileRouter = express.Router();  
const authMiddleware = require("../middleware/auth.middleware");

const { getProfile, updateProfile , postProfile } = require("../controllers/profile.controller");

profileRouter.get("/", authMiddleware, getProfile);
profileRouter.post("/", authMiddleware, postProfile);
profileRouter.put("/:id", authMiddleware, updateProfile);

module.exports = profileRouter;