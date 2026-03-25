const http = require('http');
const repo = require('./repository/Studentsrepository');

const PORT = 3000;

// Función para leer el body de la request
function getBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (e) {
                reject(new Error('JSON inválido'));
            }
        });
        req.on('error', reject);
    });
}

// Función para enviar respuesta JSON
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data, null, 2));
}

// Validar campos requeridos
function validateStudent(data) {
    const required = ['nombre', 'correo', 'carrera', 'celular'];
    const missing = required.filter(field => !data[field] || data[field].toString().trim() === '');
    return missing;
}

const server = http.createServer(async (req, res) => {
    const { method, url } = req;

    try {
        // GET /students → listar todos
        if (method === 'GET' && url === '/students') {
            return sendJSON(res, 200, repo.getAll());
        }

        // GET /students/:id → obtener uno
        const matchId = url.match(/^\/students\/(\d+)$/);
        if (method === 'GET' && matchId) {
            const student = repo.getById(matchId[1]);
            if (!student) return sendJSON(res, 404, { error: 'Estudiante no encontrado' });
            return sendJSON(res, 200, student);
        }

        // POST /students → crear
        if (method === 'POST' && url === '/students') {
            const body = await getBody(req);
            const missing = validateStudent(body);
            if (missing.length > 0) {
                return sendJSON(res, 400, {
                    error: 'Faltan campos obligatorios',
                    campos: missing
                });
            }
            const created = repo.create(body);
            return sendJSON(res, 201, created);
        }

        // PUT /students/:id → actualizar
        if (method === 'PUT' && url.match(/^\/students\/\d+$/)) {
            const id = url.split('/')[2];
            const body = await getBody(req);
            const updated = repo.update(id, body);
            if (!updated) return sendJSON(res, 404, { error: 'Estudiante no encontrado' });
            return sendJSON(res, 200, updated);
        }

        // DELETE /students/:id → eliminar
        if (method === 'DELETE' && url.match(/^\/students\/\d+$/)) {
            const id = url.split('/')[2];
            const deleted = repo.remove(id);
            if (!deleted) return sendJSON(res, 404, { error: 'Estudiante no encontrado' });
            return sendJSON(res, 200, { message: 'Estudiante eliminado', estudiante: deleted });
        }

        // TAREA: POST /ListByStatus → filtrar por estado
        if (method === 'POST' && url === '/ListByStatus') {
            const body = await getBody(req);
            if (!body.estado) {
                return sendJSON(res, 400, { error: 'El campo "estado" es requerido' });
            }
            const result = repo.getByStatus(body.estado);
            return sendJSON(res, 200, result);
        }

        // TAREA: POST /ListByGrade → filtrar por promedio mínimo
        if (method === 'POST' && url === '/ListByGrade') {
            const body = await getBody(req);
            if (body.promedio === undefined || body.promedio === '') {
                return sendJSON(res, 400, { error: 'El campo "promedio" es requerido' });
            }
            const result = repo.getByGrade(body.promedio);
            return sendJSON(res, 200, result);
        }

        // Ruta no encontrada
        sendJSON(res, 404, { error: 'Ruta no encontrada' });

    } catch (err) {
        sendJSON(res, 500, { error: 'Error interno del servidor', detalle: err.message });
    }
});

server.listen(PORT, () => {
    console.log(`API REST corriendo en http://localhost:${PORT}`);
    console.log('Endpoints disponibles:');
    console.log('  GET    /students');
    console.log('  GET    /students/:id');
    console.log('  POST   /students');
    console.log('  PUT    /students/:id');
    console.log('  DELETE /students/:id');
    console.log('  POST   /ListByStatus');
    console.log('  POST   /ListByGrade');
});