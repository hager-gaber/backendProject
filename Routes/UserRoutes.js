const express = require("express");
const router = express.Router();
const userController = require("../Controller/UserController");
const upload = require("../uploadMiddleware");

router.post("/signup", upload.single("photo"), userController.signup);
router.post("/login", userController.login);
router.put("/me", userController.protectRoutes, upload.single("photo"), userController.updateMe);
router.get("/me", userController.protectRoutes, userController.getMe);

console.log("User routes loaded");
module.exports = router;