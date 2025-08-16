import mongoose from "mongoose";

// mongoose funciona con esquemas y modelos para validar
const mascotaSchema = new mongoose.Schema({
    nombre: {type: String, required: true},
    especie: {type: String, 
        required: true,
        enum: ['perro', 'gato', 'conejo']
    },
    descripcion: {type: String, required: true},
    raza: String,
    edad: {type: Number, min:[0, 'la edad no puede ser negativa'],max: [30, 'la edad no parece correcta']},
    adoptado: {type: Boolean, default: false}
}, {versionKey: false, timestamps: true})

// mongoose funciona con modelos
const mascotaModel = mongoose.model('mascota', mascotaSchema)

export default mascotaModel