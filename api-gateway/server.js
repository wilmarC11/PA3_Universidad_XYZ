const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 4000;

app.use(cors());

// Proxy para Estudiantes
app.use('/api/estudiantes', createProxyMiddleware({ 
    target: 'http://localhost:3000', 
    changeOrigin: true,
    pathRewrite: (path, req) => {
        // Esto asegura que se envíe /api/estudiantes/... y no solo /
        return `/api/estudiantes${path}`;
    }
}));

// Proxy para Cursos
app.use('/api/cursos', createProxyMiddleware({ 
    target: 'http://localhost:3001', 
    changeOrigin: true,
    pathRewrite: (path, req) => {
        // Esto asegura que se envíe /api/cursos/... y no solo /
        return `/api/cursos${path}`;
    }
}));

app.get('/', (req, res) => {
    res.json({ mensaje: 'API Gateway funcionando correctamente' });
});

app.listen(PORT, () => {
    console.log(`API Gateway corriendo en http://localhost:${PORT}`);
});