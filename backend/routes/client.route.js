const express = require("express");
const clientRouter = express.Router();
const authMiddleware = require("../middleware/auth.middleware");

const { getClient ,getSingleClient , postClient } = require("../controllers/client.controller");

clientRouter.get("/", authMiddleware, getClient);
clientRouter.get("/summary/:id", authMiddleware, getSingleClient);
clientRouter.post("/", authMiddleware, postClient);


module.exports = clientRouter;