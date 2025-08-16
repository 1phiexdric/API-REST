import mongoose from 'mongoose';

// Define el esquema para el modelo de recursos.
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: 3
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: [/.+\@.+\..+/, 'Por favor introduce un correo válido']
    },
    password: {
        type: String,
        required: true
    },//ahora para hacer referencia a los calendarios creados por este usuario
    calendars: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Calendar'
    }]
}, {timestamps: true});

// Crea el modelo de Mongoose a partir del esquema.
const User = mongoose.model('User', userSchema);

export default User;