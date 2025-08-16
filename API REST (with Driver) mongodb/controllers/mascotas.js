import mascotasModel from "../models/mascotas.js";
class mascotasControllers {
    constructor() {
    }
    // como los metodos se conectaran a una bd son asincronos
    async create(req, res) {
        // params, peticion y respuesta
        try {
            const data = await mascotasModel.create(req.body)
            res.status(201).json(data);
        }
        catch (e) {
            res.status(500).send(e);
        }
    }
    async update(req, res) {
        // params, peticion y respuesta
        try {
            const id = req.params.id
            const data = await mascotasModel.update(id, req.body)
            res.status(200).json(data);
        }
        catch (e) {
            res.status(500).send(e);
        }
    }
    async replace(req, res){
        try {
            const id = req.params.id
            const data = await mascotasModel.replace(id, req.body)
            
            res.status(206).json(data);
        }
        catch (e) {
            res.status(500).send(e);
        }
    }
    async delete(req, res) {
        // params, peticion y respuesta
        try {
            const id = req.params.id
            const data = await mascotasModel.delete(id)
            res.status(206).json(data);
        }
        catch (e) {
            res.status(500).send(e);
        }
    }
    async getAll(req, res) {
        // params, peticion y respuesta
        try {
            const data = await mascotasModel.getAll()
            res.status(200).send(data);
        }
        catch (e) {
            res.status(500).send(e);
        }
    }
    async getOne(req, res) {
        // params, peticion y respuesta
        try {
            const id = req.params.id
            const data = await mascotasModel.getOne(id)
            if(data){
                res.status(200).send(data);
            }else{
                res.status(404).send({"message":"Mascota no encontrada"})
            }
        }
        catch (e) {
            res.status(500).send(e);
        }
    }
}
//se exporta una instancia, para que ya se pueda usar directamente
export default new mascotasControllers();
