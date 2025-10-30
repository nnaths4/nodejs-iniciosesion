// Importamos el módulo express
const express = require('express');

// Creamos una instancia de la aplicacion
const app = express();

// Definimos el puerto donde leera el servidor
const PORT = 4000;

// Middleware para que Express pueda leer datos en formato JSON
app.use(express.json());

// Datos de ejemplo para el ejercicio
let usuarios = [];

// Ruta para registrar usuario
app.post('/registro', (req, res) => {
  const { usuario, contrasena } = req.body;

  // Validacion: si falta alguno de los datos
  if (!usuario || !contrasena) {
    return res.status(400).json({ mensaje: 'Debe enviar usuario y contraseña' });
  }

  // Verificar si el usuario ya existe
  const existe = usuarios.find(u => u.usuario === usuario);
  if (existe) {
    return res.status(400).json({ mensaje: 'El usuario ya existe' });
  }

  // Agregar usuario nuevo
  usuarios.push({ usuario, contrasena });
  res.status(201).json({ mensaje: 'Usuario registrado correctamente' });
});

// Ruta para iniciar sesion
app.post('/login', (req, res) => {
  const { usuario, contrasena } = req.body;

  // Buscar usuario en la lista
  const user = usuarios.find(u => u.usuario === usuario && u.contrasena === contrasena);

  if (user) {
    res.json({ mensaje: 'Autenticación satisfactoria' });
  } else {
    res.status(401).json({ mensaje: 'Error en la autenticación' });
  }
});

// Ruta principal (mensaje de prueba)
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente');
});

// Iniciamos el servidor
app.listen(4000, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
