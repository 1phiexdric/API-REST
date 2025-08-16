import 'dotenv/config';
import express from 'express';
import routeMascotas from './routes/mascotas.js';
const app = express();

//middleware
// para que los datos se puedan procesar como json
app.use(express.json());

// entender y leer los datos enviados desde un formulario HTML.
app.use(express.urlencoded({extended: true}))

app.use('/api/mascotas', routeMascotas);

try {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`el servidor esta funcionando en el puerto ${PORT}`);
    });
}
catch (e) {
    console.log(e);
}
