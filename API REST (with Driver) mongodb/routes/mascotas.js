import express from 'express'
// Se importa el controlador de mascotas para poder usar sus metodos.
import mascotaControllers from '../controllers/mascotas.js'

const routeMascotas = express.Router()

routeMascotas.post('/', mascotaControllers.create)
routeMascotas.get('/:id', mascotaControllers.getOne)
routeMascotas.get('/', mascotaControllers.getAll)
routeMascotas.patch('/:id', mascotaControllers.update)
routeMascotas.put('/:id', mascotaControllers.replace)
routeMascotas.delete('/:id', mascotaControllers.delete)

export default routeMascotas;
