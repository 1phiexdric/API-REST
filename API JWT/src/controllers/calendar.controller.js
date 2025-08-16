import Calendar from '../models/calendar.model.js';
import User from '../models/user.model.js';
import Event from '../models/event.model.js';
import Sharedcalendar from '../models/sharedcalendar.model.js';
class CalendarController {
    // create crea un nuevo recurso.
    async create(req, res) {
        try {
            const id = req.idConectado
            const {title, description} = req.body
            const newdata = await Calendar.create({
                title, description, user: id
            })
            const userInfo = await User.findById(id)
            userInfo.calendars.push(newdata.id)
            userInfo.save()
            res.status(201).json({objectCreated: newdata})
        } catch (error) {
            console.log(error);
            res.status(400).json({ message: error.message });
        }
    }
    
    // getAll recupera todos los recursos.
    async getAll(req, res) {
        try {
            const id = req.idConectado
            const data = await Calendar.find({user: id});
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    // getById recupera un recurso por su ID.
    async getById(req, res) {
        try {
            const idConected = req.idConectado
            const data = await Calendar.findById(req.params.id);
            
            if (data) {
                if(data.user.toString() != idConected){
                    return res.status(403).json({msg: "Este usuario no tiene permitido acceder a este formulario"})
                };
                res.status(200).json(data);
            } else {
                res.status(404).json({ message: 'Recurso no encontrado' });
            }
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }


    // update actualiza un recurso existente por su ID.
    async update(req, res) {
        try {
            const idConected = req.idConectado
            const updatedData = await Calendar.findOneAndUpdate({ _id: req.params.id, user: idConected },req.body,
            { new: true } );
            if (updatedData) {
                res.status(200).json(updatedData);
            } else {
                res.status(404).json({ message: 'Recurso no encontrado' });
            }
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    // delete elimina un recurso por su ID.
    async delete(req, res) {
        try {
            const idConected = req.idConectado
            const calendarId= req.params.id
            const dataToDelete = await Calendar.findById(calendarId);
            if (!dataToDelete) {
               return res.status(404).json({
      message: 'Calendario no encontrado' });
           }
            if(dataToDelete.user.toString() != idConected){
                return res.status(403).json({msg: "Este usuario no tiene permitido acceder a este formulario"})
            }
            
            await Event.deleteMany({calendar: calendarId})
            await Sharedcalendar.deleteMany({calendar: calendarId})
            await User.updateOne({ _id: idConected}, { $pull: { calendars: calendarId } });
            await Calendar.findByIdAndDelete(calendarId)
            res.json({msg: "Calendario y datos asociados eliminados exitosamente"})
            
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

// Exporta una única instancia del controlador para mantener la consistencia.
export default new CalendarController();
