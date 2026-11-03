const express = require("express");
const router = express.Router();
const bodyParser = require("body-parser");
const urlencodedParser = bodyParser.urlencoded({extended:false});
const jsonParser = express.json();
const homeController = require("../controllers/homeController.js");

router.get("/", homeController.getIndex);

module.exports = router;
