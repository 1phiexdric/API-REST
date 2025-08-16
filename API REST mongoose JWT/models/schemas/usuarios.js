import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email:{
        type: String,
        required: true,
        unique: true,//hace que sea unico
        trim: true

    },
    nombre:{
        type: String,
        required: true,
        trim: true

    },
    telefono:{
        type: String,
        required: true,

    },
    clave:{
        type: String,
        required: true,

    },
})

const userModel = mongoose.model('user', userSchema)

export default userModel