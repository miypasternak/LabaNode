const express = require("express");
const adminController = require("../controllers/adminController.js");
const bodyParser = require("body-parser");
const router = express.Router();
const bodyPaster = require("body-parser");
const { route } = require(".");
const urlencodedParser = bodyParser.urlencoded({extended:false});
const jsonParser = express.json();

//контроллеры для админ панели
router.get("/", adminController.getArticleAll);
router.get("/:idArticle", adminController.getArticle);
router.post("/addArticle", adminController.addArticle);
router.post("/editArticle", adminController.editArticle);
router.post("/deleteArticle", adminController.deleteArticle);

module.exports = router;