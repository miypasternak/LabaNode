const News = require("../models/newsModel.js"); 

exports.getIndex = async function (req, res)
{
    let m = await News.getAll();
    res.render("index", {data:m});
}

exports.getNews = async function (req, res)
{
    let m = await News.getOne(req.params.idNews);
    if (m.lenght === 0) return res.status(404).send("Новость не найдена");
    res.render("newsShow", {data:m});
}