import express from 'express'
// Se importa el controlador de mascotas para poder usar sus metodos.
import mascotaControllers from '../controllers/mascotas.js'
import { verificarToken } from '../helpers/autenticacio.js'
const routeMascotas = express.Router()

routeMascotas.post('/', mascotaControllers.create)
routeMascotas.get('/:id', mascotaControllers.getOne)
routeMascotas.get('/', mascotaControllers.getAll)
routeMascotas.patch('/:id', mascotaControllers.update)
routeMascotas.put('/:id', verificarToken,mascotaControllers.replace)// rutas privadas
routeMascotas.delete('/:id', verificarToken, mascotaControllers.delete)

export default routeMascotas;
