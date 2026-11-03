const mysql = require("mysql2");
const { connect } = require("./routes");
connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "article",
    password: ""
  }).promise();
  connection.connect(function(err){
    if (err) {
      return console.error("Ошибка: " + err.message);
    }
    else{
      console.log("Подключение к серверу MySQL успешно установлено");
    }
  });
module.exports = connection;
