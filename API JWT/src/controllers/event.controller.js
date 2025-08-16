import Event from '../models/event.model.js';
import Calendar from '../models/calendar.model.js'
class EventController {

    // getAll recupera todos los recursos.
    async getAll(req, res) {
        try {
            const idConectado = req.idConectado
            const {calendarId} = req.params
            const findCalendar = await Calendar.findById(calendarId)
            if(!findCalendar){
                return res.status(400).json({msg: "Calendario no encontrado"})
            }
            if(findCalendar.user.toString() !== idConectado){
                return res.status(403).json({msg: "Este usuario no tiene permiso al calendario"})
            }
            const events = await Event.find({calendar: calendarId})
            res.json({events})
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }


    // create crea un nuevo recurso.
    async create(req, res) {
        try {
            const idConectado = req.idConectado
            const {calendarId} = req.params
            const findedCalendar = await Calendar.findById(calendarId)
            if(!findedCalendar){
                return res.status(400).json({msg: "Calendario no encontrado"})

            }
            if(findedCalendar.user.toString() != idConectado){
                return res.status(403).json({msg: "Este usuario no tiene permiso al calendario"})
            }
            const {title, description, date, location} =req.body
            const eventCreated = await Event.create({
                calendar: calendarId, title, description, date, location
            })
            findedCalendar.events.push(eventCreated.id)
            findedCalendar.save()
            res.json({eventCreated})
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    // update actualiza un recurso existente por su ID.
    async update(req, res) {
        try {
            const {eventId} = req.params
            const idConectado = req.idConectado
            const event = await Event.findById(eventId)
            if(!event){
               return res.status(400).json({msg: "El evento no existe"})
            }
            const calendar = await Calendar.findById(event.calendar)
            if(idConectado != calendar.user.toString()){
                return res.status(403).json("NO tienes autorizacion para actualizar este calendario")
            }
            const updatedEvent = await Event.findByIdAndUpdate(eventId, req.body, {new: true, runValidators: true})
            res.json({msg: "Evento actualizado exitosamente", event: updatedEvent})
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    // delete elimina un recurso por su ID.
    async delete(req, res) {
        try {
            const {eventId} = req.params
            const idConectado = req.idConectado
            const event = await Event.findById(eventId)
            const calendarId = event.calendar
            if(!event){
                return res.status(404).json({msg: "El evento no existe"})
            }
            const calendar = await Calendar.findById(calendarId)
            if(calendar.user.toString() !== idConectado){
                return res.status(403).json({msg: "NO tienes permiso para eliminar eventos de este calendario"})

            }
            await Event.findByIdAndDelete(eventId)
            calendar.events.pull(eventId)
            calendar.save()
            res.json({msg: "evento eliminado exitosamente"})
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

// Exporta una única instancia del controlador para mantener la consistencia.
export default new EventController();
