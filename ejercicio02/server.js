const http = require('http');
const fs = require('fs');
const path = require('path');
const Handlebars = require('handlebars');

const PORT = 3000;

// Función para renderizar una plantilla .hbs con datos
function renderTemplate(templateName, data) {
    const filePath = path.join(__dirname, 'views', templateName + '.hbs');
    const source = fs.readFileSync(filePath, 'utf-8');
    const template = Handlebars.compile(source);
    return template(data);
}

const server = http.createServer((req, res) => {
    const url = req.url;

    if (url === '/') {
        const html = renderTemplate('home', {
            title: 'Página Principal',
            message: 'Bienvenido al servidor con Handlebars!'
        });
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);

    } else if (url === '/about') {
        // TAREA: Vista about con info del curso
        const html = renderTemplate('about', {
            course: 'Desarrollo de Aplicaciones Web Avanzado',
            teacher: 'Ricardo Coello Palomino',
            date: new Date().toLocaleDateString('es-PE'),
            section: '5 - C24 - Sección C-D'
        });
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);

    } else if (url === '/students') {
        // TAREA: Vista students con #each e #if para nota > 15
        const students = [
            { nombre: 'Ana García', nota: 18 },
            { nombre: 'Luis Pérez', nota: 12 },
            { nombre: 'María Torres', nota: 16 },
            { nombre: 'Carlos Ríos', nota: 9 },
            { nombre: 'Sofía Luna', nota: 20 },
            { nombre: 'Diego Vega', nota: 14 },
        ];

        // Agregar campo "aprobado" si nota > 15
        const studentsConEstado = students.map(s => ({
            ...s,
            aprobado: s.nota > 15
        }));

        const html = renderTemplate('students', { students: studentsConEstado });
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);

    } else {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>404 - Página no encontrada</h1>');
    }
});

server.listen(PORT, () => {
    console.log(`Servidor con Handlebars corriendo en http://localhost:${PORT}`);
});