const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'rondonia123', //Trocar para a senha do seu mysql
    database: 'paises_copa'
});

db.connect(err => {
    if (err) throw err;
    console.log('Conectado ao MySQL');
})

module.exports = db;