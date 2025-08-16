import Calendar from '../models/calendar.model.js';
import Sharedcalendar from '../models/sharedcalendar.model.js';
import User from '../models/user.model.js';

class SharedcalendarController {
    async share(req, res) {
        try {
            const idConectado = req.idConectado
            const { calendarId, shareWithEmail, permissions } = req.body
            const calendar = await Calendar.findById(calendarId)
            if (calendar.user.toString() !== idConectado) {
                return res.status(403).json({ msg: "NO tienes permiso para compartir este calendario" })
            }
            const destinatary = await User.findOne({ email: shareWithEmail })
            if (!destinatary) {
                return res.status(404).json({ msg: "Usuario no encontrado" })
            }
            if (destinatary._id.toString() == idConectado) {
                return res.status(400).json({ msg: "no compartir consigo mismo" })
            }
            const sharedcalendarExist = await Sharedcalendar.findOne({ calendar: calendarId, sharedWith: destinatary._id })
            if (sharedcalendarExist) {
                return res.status(400).json({ msg: "el calendario ya esta compartido con ese usuario" })
            }
            const newSharedCalendar = await Sharedcalendar.create({
                calendar: calendarId,
                sharedWith: destinatary._id,
                permissions: permissions
            })
            res.json({ msg: "Calendario compartido con exito" })
        } catch (e) {
            res.status(500).json({ error: e })
        }
    }
    async getSharedWithMe(req, res) {
        try {
            const idConectado = req.idConectado
            const shareWithMe = await Sharedcalendar.find({ sharedWith: idConectado }).populate('calendar')
            res.json({ shareWithMe })
            
        } catch (e) {
            res.status(500).json({ error: e })
        }
    }
    async getSharedByMe(req, res) {
        try {
            const idConectado = req.idConectado
            const allCalendars = await Calendar.find({ user: idConectado })
            
                const myCalendarIds = allCalendars.map(calendar => calendar._id)
                const sharedEntries = await Sharedcalendar.find({calendar: {$in: myCalendarIds}}).populate('calendar', 'title description').populate('sharedWith', 'username email')
                res.json({sharedEntries})
        
        } catch (e) {
            res.status(500).json({ error: e })
        }
    }
}

// Exporta una única instancia del controlador para mantener la consistencia.
export default new SharedcalendarController();
