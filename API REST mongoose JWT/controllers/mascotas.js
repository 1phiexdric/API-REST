import mascotasModel from "../models/schemas/mascotas.js";

class mascotasControllers {
    // Crea una nueva mascota en la base de datos.
    async create(req, res) {
        try {
            const data = await mascotasModel.create(req.body);
            res.status(201).json(data);
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }

    // Actualiza una mascota existente por su ID.
    async update(req, res) {
        try {
            const { id } = req.params;
            const data = await mascotasModel.findOneAndUpdate({ _id: id }, req.body, {
                new: true, // Devuelve el documento modificado
                runValidators: true, // Corre los validadores del schema
            });
            if (!data) {
                return res.status(404).json({ message: "Mascota no encontrada" });
            }
            res.status(200).json(data);
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }

    // Reemplaza una mascota existente por su ID.
    async replace(req, res) {
        try {
            const { id } = req.params;
            const data = await mascotasModel.findOneAndReplace({ _id: id }, req.body, {
                new: true,
                runValidators: true,
            });
            if (!data) {
                return res.status(404).json({ message: "Mascota no encontrada" });
            }
            res.status(200).json(data);
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }

    // Elimina una mascota por su ID.
    async delete(req, res) {
        try {
            const { id } = req.params;
            const data = await mascotasModel.findOneAndDelete({ _id: id });
            if (!data) {
                return res.status(404).json({ message: "Mascota no encontrada" });
            }
            res.status(200).json(data);
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }

    // Obtiene todas las mascotas.
    async getAll(req, res) {
        try {
            const data = await mascotasModel.find({});
            res.status(200).json(data);
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }

    // Obtiene una mascota específica por su ID.
    async getOne(req, res) {
        try {
            const { id } = req.params;
            const data = await mascotasModel.findById(id);
            if (data) {
                res.status(200).json(data);
            } else {
                res.status(404).json({ message: "Mascota no encontrada" });
            }
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }
}

// Se exporta una instancia del controlador para su uso en las rutas.
export default new mascotasControllers();
