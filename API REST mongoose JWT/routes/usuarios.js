import express from 'express'
import usuario from '../controllers/usuario.js'
import { verificarToken } from '../helpers/autenticacio.js'

const routerUser = express.Router()

routerUser.post('/register', usuario.register)
routerUser.post('/login', usuario.login)
routerUser.get('/profile', verificarToken, usuario.getProfile)

export default routerUser