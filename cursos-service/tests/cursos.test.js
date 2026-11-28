const request = require('supertest');
const app = require('../server'); // <-- ESTO ES CLAVE (apunta al server de cursos)

describe('Pruebas del Microservicio de Cursos', () => {
    
    let cursoId;
    const randomNum = Math.floor(Math.random() * 10000);
    const codigoUnico = `CUR_${randomNum}`;

    it('Debería listar todos los cursos (GET)', async () => {
        const res = await request(app).get('/api/cursos');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    it('Debería registrar un nuevo curso (POST)', async () => {
        const res = await request(app)
            .post('/api/cursos')
            .send({
                codigo: codigoUnico,
                nombre: "Curso de Prueba",
                creditos: 3,
                docente: "Docente Test"
            });
        expect(res.statusCode).toEqual(201);
    });

    it('Debería fallar al registrar con datos incompletos (POST)', async () => {
        const res = await request(app)
            .post('/api/cursos')
            .send({
                codigo: `CUR_INC_${randomNum}`
            });
        expect(res.statusCode).toEqual(400);
    });

    it('Debería obtener un curso por ID (GET)', async () => {
        const listRes = await request(app).get('/api/cursos');
        const cursoCreado = Array.isArray(listRes.body) 
            ? listRes.body.find(c => c.codigo === codigoUnico) 
            : null;
        
        if (cursoCreado) {
            const res = await request(app).get(`/api/cursos/${cursoCreado.id}`);
            expect(res.statusCode).toEqual(200);
            expect(res.body.codigo).toEqual(codigoUnico);
            cursoId = cursoCreado.id;
        }
    });

    it('Debería eliminar un curso (DELETE)', async () => {
        if (cursoId) {
            const res = await request(app).delete(`/api/cursos/${cursoId}`);
            expect(res.statusCode).toEqual(200);
        }
    });
});