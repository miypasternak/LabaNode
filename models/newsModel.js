const connection = require("../mysql.js");

exports.getAll = async function () {
    let arr = [];
    await connection.query("select * from News")
    .then(data => { arr = data[0];})
    .catch(err => { console.log(err); });
    return arr;
}

exports.getOne = async function (idNews) {
    let arr = [];
    await connection.query("select * from News where idNews=?", [idNews])
    .then(data => { arr = data[0];})
    .catch(arr => { console.log(arr);})
    return arr;
}