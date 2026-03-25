let students = [
    {
        id: 1,
        nombre: 'Ana García',
        correo: 'ana@ejemplo.com',
        carrera: 'Ingeniería de Sistemas',
        celular: '987654321',
        promedio: 18.5,
        estado: 'activo'
    },
    {
        id: 2,
        nombre: 'Luis Pérez',
        correo: 'luis@ejemplo.com',
        carrera: 'Ingeniería Civil',
        celular: '912345678',
        promedio: 12.0,
        estado: 'inactivo'
    },
    {
        id: 3,
        nombre: 'María Torres',
        correo: 'maria@ejemplo.com',
        carrera: 'Administración',
        celular: '945678901',
        promedio: 16.0,
        estado: 'activo'
    }
];

let nextId = 4;

// Listar todos
function getAll() {
    return students;
}

// Buscar por ID
function getById(id) {
    return students.find(s => s.id === parseInt(id)) || null;
}

// Crear nuevo estudiante
function create(data) {
    const newStudent = {
        id: nextId++,
        nombre: data.nombre,
        correo: data.correo,
        carrera: data.carrera,
        celular: data.celular,
        promedio: data.promedio || 0,
        estado: data.estado || 'activo'
    };
    students.push(newStudent);
    return newStudent;
}

// Actualizar estudiante
function update(id, data) {
    const index = students.findIndex(s => s.id === parseInt(id));
    if (index === -1) return null;
    students[index] = { ...students[index], ...data, id: parseInt(id) };
    return students[index];
}

// Eliminar estudiante
function remove(id) {
    const index = students.findIndex(s => s.id === parseInt(id));
    if (index === -1) return null;
    const deleted = students[index];
    students.splice(index, 1);
    return deleted;
}

// TAREA: Listar por estado
function getByStatus(estado) {
    return students.filter(s => s.estado === estado);
}

// TAREA: Listar por promedio mínimo
function getByGrade(promedioMinimo) {
    return students.filter(s => s.promedio >= parseFloat(promedioMinimo));
}

module.exports = { getAll, getById, create, update, remove, getByStatus, getByGrade };