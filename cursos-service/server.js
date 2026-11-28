const express = require('express');
const cors = require('cors');
require('dotenv').config();

const cursoRoutes = require('./src/routes/cursoRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/cursos', cursoRoutes);

app.get('/', (req, res) => {
    res.json({ mensaje: 'Microservicio de Cursos funcionando' });
});

if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`Microservicio de Cursos corriendo en http://localhost:${PORT}`);
    });
}

module.exports = app;