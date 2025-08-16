import userModel from "../models/schemas/usuarios.js";
import bcrypt from 'bcrypt'
import { generateToken } from "../helpers/autenticacio.js";
class userControllers {
    constructor(){

    }
    async register(req, res){
        try{
            const { email, nombre, telefono, clave} = req.body
            const usuarioExist = await userModel.findOne({email})
            if(usuarioExist){
                return res.status(400).json({error: 'El usuario ya existe'})
            }
            // bcrypt codifica la clave
            const claveEncriptada = await bcrypt.hash(clave, 10)
            const data = await userModel.create({
                email, nombre, telefono, clave: claveEncriptada
            })
            res.status(201).json(data)
        }catch(e){
            console.log(e);
        }
    }
    async login(req, res){
        const { email, clave} = req.body
        const usuarioExist = await userModel.findOne({email})
            if(!usuarioExist){
                return res.status(400).json({error: 'El usuario no existe'})
            }
        const claveValida = await bcrypt.compare(clave, usuarioExist.clave)// compara las claves
        if(!claveValida){
            return res.status(400).json({error: 'Clave no valida'})
        }
        const token = generateToken(email)
        return res.json({msg: 'usuario authenticado', token})
    }
    async getProfile(req, res){
        try{
            const data = await userModel.findOne({email: req.emailConectado})
            console.log(data);
            res.json({data})
        }catch(e){
            res.status(500).json({error: e})
        }
        }
}

// Se exporta una instancia del controlador para su uso en las rutas.
export default new userControllers();
