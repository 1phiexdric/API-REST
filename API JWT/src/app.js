import 'dotenv/config';
import express from 'express';
import cors from 'cors'
import dbClient from './config/dbclient.js';
import usersRoutes from './routes/user.route.js';

import calendarsRoutes from './routes/calendar.route.js';

import eventsRoutes from './routes/event.route.js';

import sharedcalendarsRoutes from './routes/sharedcalendar.route.js';

const app = express();
// los cors sirven para que en la aplicacion, el navegador pueda hacer la peticion
// desde esa url, el navegador basicamente, le pregunta al backend, esta direccion puede hacer solicitudes
// y el backend responde si si o sino
const corsOptions = {
  origin: '*', // El comodín para "todos los orígenes"
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));


// Middlewares para parsear el cuerpo de las solicitudes.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configuración de las rutas de la API.

app.use('/api/users', usersRoutes);

app.use('/api/calendars', calendarsRoutes);

app.use('/api/events', eventsRoutes);

app.use('/api/sharedcalendars', sharedcalendarsRoutes);

// Puerto en el que se ejecutará el servidor.
const PORT = process.env.PORT || 3000;

// Inicia el servidor y se conecta a la base de datos.
app.listen(PORT, () => {
    console.log(`El servidor se está ejecutando en el puerto ${PORT}`);
    dbClient.connect();
});
