import mongoose from 'mongoose';

// Define el esquema para el modelo de recursos.
const sharedcalendarSchema = new mongoose.Schema({
    calendar: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Calendar'
        },
    sharedWith: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    permissions: {
        type: String,
        required: true,
        enum: ['read-only', 'read-write'],
        default: 'read-only'
    }
});

// Crea el modelo de Mongoose a partir del esquema.
const Sharedcalendar = mongoose.model('Sharedcalendar', sharedcalendarSchema);

export default Sharedcalendar;