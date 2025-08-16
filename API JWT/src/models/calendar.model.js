import mongoose from 'mongoose';

// Define el esquema para el modelo de recursos.
const calendarSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String
    },
    events: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event'
    }]
});

// Crea el modelo de Mongoose a partir del esquema.
const Calendar = mongoose.model('Calendar', calendarSchema);

export default Calendar;