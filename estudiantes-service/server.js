const express = require('express');
const cors = require('cors');
require('dotenv').config();

const estudianteRoutes = require('./src/routes/estudianteRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Ruta base
app.use('/api/estudiantes', estudianteRoutes);

// Ruta de salud (health check)
app.get('/', (req, res) => {
    res.json({ mensaje: 'Microservicio de Estudiantes funcionando' });
});

// Solo escuchar si no estamos en modo test (para evitar conflictos con Jest)
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`Microservicio de Estudiantes corriendo en http://localhost:${PORT}`);
    });
}

module.exports = app; // Exportamos para Supertest