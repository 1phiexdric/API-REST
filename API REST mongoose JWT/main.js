import 'dotenv/config';
import express from 'express';
import routeMascotas from './routes/mascotas.js';
import dbclient from './config/dbclient.js';
import routerUser from './routes/usuarios.js';
const app = express();

//middleware
// para que los datos se puedan procesar como json
app.use(express.json());

// entender y leer los datos enviados desde un formulario HTML.
app.use(express.urlencoded({extended: true}))

app.use('/mascotas', routeMascotas);
app.use('/users', routerUser);

try {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`el servidor esta funcionando en el puerto ${PORT}`);
    });
}
catch (e) {
    console.log(e);
}
process.on('SIGINT', async()=>{
    dbclient.close()
    process.exit(0)
})