const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    const url = req.url;

    if (url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
      <h1>Página Principal</h1>
      <p>Bienvenido al servidor Node.js</p>
      <ul>
        <li><a href="/about">Acerca de</a></li>
        <li><a href="/contact">Contacto</a></li>
        <li><a href="/services">Servicios</a></li>
        <li><a href="/error">Simular error 500</a></li>
      </ul>
    `);

    } else if (url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
      <h1>Acerca de</h1>
      <p>Este es un servidor web creado con Node.js puro.</p>
      <a href="/">Volver al inicio</a>
    `);

    } else if (url === '/contact') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
      <h1>Contacto</h1>
      <p>Puedes contactarnos en: contacto@ejemplo.com</p>
      <a href="/">Volver al inicio</a>
    `);

    } else if (url === '/services') {
        // TAREA: Nueva ruta /services
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
      <h1>Servicios</h1>
      <ul>
        <li>Desarrollo Web</li>
        <li>Diseño de Interfaces</li>
        <li>Consultoría Técnica</li>
        <li>Soporte y Mantenimiento</li>
      </ul>
      <a href="/">Volver al inicio</a>
    `);

    } else if (url === '/error') {
        // TAREA: Ruta /error con código 500
        res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
      <h1>Error 500 - Error Interno del Servidor</h1>
      <p>Algo salió mal en el servidor.</p>
      <a href="/">Volver al inicio</a>
    `);

    } else {
        // Cualquier otra ruta → 404
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
      <h1>Error 404 - Página no encontrada</h1>
      <p>La ruta <strong>${url}</strong> no existe.</p>
      <a href="/">Volver al inicio</a>
    `);
    }
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});