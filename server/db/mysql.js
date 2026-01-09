const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Aakash@123",
  database: "messenger_db"
});

module.exports = pool.promise();
