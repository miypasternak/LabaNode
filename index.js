const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const urlencodedParser = bodyParser.urlencoded({extended:false});
app.use(express.static(__dirname + "/public")); // публичный css, модули js
app.set("view engine", "ejs"); // выдаем пользователю не просто html. a ejs (динамическое обновление из бд)
app.use(bodyParser.urlencoded({extended:true})); // принятие данных из формы
app.use(bodyParser.json()) // принятие данных из формы

const index = require("./routes/index");
app.use("/",index);

const article = require("./routes/article");
app.use("/article",article);

const admin = require("./routes/admin");
app.use("/admin", admin);

app.listen(3000);