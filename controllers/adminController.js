const Models = require("../models/adminModel.js");

exports.getArticleAll = async function (req, res) 
{
    let m = await Models.getAll();
    res.render("adminArticles", {data:m});
}

exports.getArticle = async function (req, res)
{
    let m = await Models.getOne(req.params.idArticle);
    if (m.length === 0) {
        return res.status(404).send("Статья не найдена");
    }
    res.render("adminArticleShow", {data:m});
}

exports.addArticle = async function (req, res) {
    await Models.addOne(req.body);
    let m = await Models.getAll();
    res.render("adminArticles", {data:m});
}

exports.editArticle = async function (req, res) {
    await Models.editOne(req.body);
    res.redirect("/admin/" + req.body.idArticle);
}

exports.deleteArticle = async function (req, res) {
    await Models.deleteOne(req.body.idArticle);
    res.redirect("/admin/");
}