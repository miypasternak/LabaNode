const express = require("express");
const articleController = require("../controllers/articleController.js");
const router = express.Router();
const bodyParser = require("body-parser");
const { route } = require(".");
const urlencodedParser = bodyParser.urlencoded({extended:false});
const jsonParser = express.json();

router.get("/",articleController.getArticleAll);
router.get("/:idArticle", articleController.getArticle);

module.exports = router;