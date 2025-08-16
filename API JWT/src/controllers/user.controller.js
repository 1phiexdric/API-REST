import User from '../models/user.model.js';
import bcrypt from 'bcrypt'
import { generateToken } from '../helpers/autenticacion.js';
class UserController {
    async register(req, res){
        try{
            const {username, email, password, cratedAt} = req.body
            const userExist = await User.findOne({email})
            if(userExist){
                return res.status(400).json({error: 'El usuario ya existe'})
            }
            const encriptedPassword = await bcrypt.hash(password, 10)
            const data = await User.create({
                email, username, password: encriptedPassword, cratedAt
            })
            res.status(201).json(data)
        }catch(e){
            res.status(400).json({error: e})
            console.log(e);
        }
    }
    async login(req, res){
        try{
           const {email, password} = req.body
           const usersExist = await User.findOne({email})
           if(!usersExist){
            return res.status(400).json({error: 'El usuario no existe'})
           } 
           const passwordvalid = await bcrypt.compare(password, usersExist.password)
           const token = generateToken(email, usersExist.id)
           res.json({msg: 'usuario authenticado', token})
        }catch(e){
            return res.status(400).json({error: e})
        }
    }
    async getProfile(req, res){
        try{
            const data = await User.findOne({email: req.emailConectado})
            console.log(data);
            res.json({data})
        }catch(e){
            console.log(e);
            res.status(500).json({error: e})
        }
        }
}

// Exporta una única instancia del controlador para mantener la consistencia.
export default new UserController();
