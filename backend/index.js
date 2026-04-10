const express = require('express');
const cors = require('cors');
const paisesRoutes = require('./routes/paises');
 
const app = express();
app.use(cors());
app.use(express.json());
 
app.get('/', (req, res) => {
    res.send('API rodando!');
});
 
app.use('/paises', paisesRoutes);
 
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
 