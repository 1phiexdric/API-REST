import jsonwebtoken from 'jsonwebtoken'
import 'dotenv/config'

export function generateToken(email){
    return jsonwebtoken.sign({email}, process.env.JWT_SECRET, {
        expiresIn: '1h'
    })
}


export function verificarToken(req, res, next){
    //next le dice a express que continue ejecutando
    const token = req.header('Authorization')?.replace('Bearer ', '')
    console.log(token);
    if(!token){
        return res.status(401).json({error: 'token requerido'})
        
    }
    try{
        const data = jsonwebtoken.verify(token, process.env.JWT_SECRET)
        //console.log(data.email);
        req.emailConectado = data.email;
        //res.json({msg: 'token valido'})
        next()// permite avanzar, para seguir encadenando middleware
    }catch(e){
        
        res.status(401).json({error: 'token no valido'})
    }
}