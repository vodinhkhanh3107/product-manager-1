const express = require("express");
const router = express.Router();
const controller = require("../../controllers/client/home.controller");

router.get("/", controller.index);

// router.get("/index2", (req, res) => {
//   res.send("Trang chủ 2")
// });

module.exports = router;
