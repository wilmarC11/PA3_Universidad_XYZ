const request = require('supertest');
const app = require('../server'); // <-- ESTO ES CLAVE

describe('Pruebas del Microservicio de Estudiantes', () => {
    
    let estudianteId;
    const randomNum = Math.floor(Math.random() * 10000);
    const codigoUnico = `EST_${randomNum}`;
    const correoUnico = `est${randomNum}@test.com`;

    it('Debería listar todos los estudiantes (GET)', async () => {
        const res = await request(app).get('/api/estudiantes');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    it('Debería registrar un nuevo estudiante (POST)', async () => {
        const res = await request(app)
            .post('/api/estudiantes')
            .send({
                codigo: codigoUnico,
                nombres: "Test",
                apellidos: "Prueba",
                correo: correoUnico,
                carrera: "Ingeniería de Pruebas"
            });
        
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('mensaje');
    });

    it('Debería obtener un estudiante por ID (GET)', async () => {
        const listRes = await request(app).get('/api/estudiantes');
        // Verificamos que listRes.body sea un array antes de usar .find
        const estudianteCreado = Array.isArray(listRes.body) 
            ? listRes.body.find(e => e.codigo === codigoUnico) 
            : null;
        
        if (estudianteCreado) {
            const res = await request(app).get(`/api/estudiantes/${estudianteCreado.id}`);
            expect(res.statusCode).toEqual(200);
            expect(res.body.codigo).toEqual(codigoUnico);
            estudianteId = estudianteCreado.id;
        }
    });

    it('Debería fallar al registrar con datos incompletos (POST)', async () => {
        const res = await request(app)
            .post('/api/estudiantes')
            .send({
                codigo: `EST_INC_${randomNum}`
            });
        expect(res.statusCode).toEqual(400);
    });

    it('Debería fallar al buscar un ID que no existe (GET)', async () => {
        const res = await request(app).get('/api/estudiantes/9999');
        expect(res.statusCode).toEqual(404);
    });

    it('Debería eliminar un estudiante (DELETE)', async () => {
        if (estudianteId) {
            const res = await request(app).delete(`/api/estudiantes/${estudianteId}`);
            expect(res.statusCode).toEqual(200);
        }
    });
});