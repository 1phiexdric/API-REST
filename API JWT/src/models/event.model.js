import mongoose from 'mongoose';

// Define el esquema para el modelo de recursos.
const eventSchema = new mongoose.Schema({
    calendar: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Calendar'
    },
    title:{
        type: String,
        required: true
    },
    description:{
        type: String
    },
    date: {
        type: Date,
        required: true
    }
});

// Crea el modelo de Mongoose a partir del esquema.
const Event = mongoose.model('Event', eventSchema);

export default Event;