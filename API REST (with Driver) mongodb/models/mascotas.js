import dbclient from "../config/dbclient.js";
import { ObjectId } from "mongodb"; // ¡Importa ObjectId!

class MascotasModels{
    async create(mascota){
        const colMascotas = dbclient.db.collection('mascotas')
        // Se obtiene la base de datos y se asigna a la variable db
        // Se accede a la coleccion mascotas por medio de la variable db y no directamente desde dbclient
        
        return await colMascotas.insertOne(mascota)
    }

    async update(id, mascota){
        const colMascotas = dbclient.db.collection('mascotas')
        // es super importante {$set: mascota}
        return await colMascotas.updateOne({_id: new ObjectId(id)}, {$set: mascota})
    }
    async replace(id, mascota){
        const colMascotas = dbclient.db.collection('mascotas')
        
        return await colMascotas.replaceOne({_id: new ObjectId(id)}, { 
            ...mascota
        })
    }
    
    async delete(id){
        const colMascotas = dbclient.db.collection('mascotas')
        return await colMascotas.deleteOne({_id: new ObjectId(id)})
    }

    async getAll(){
        const colMascotas = dbclient.db.collection('mascotas')
        return await colMascotas.find({}).toArray();
    }

    async getOne(id){
        const colMascotas = dbclient.db.collection('mascotas')
        // 1. Convertir el string 'id' a un objeto ObjectId (new ObjectId(id))
        // Esto es CRUCIAL para buscar por el _id de MongoDB
        //findOne encontrar uno
        return await colMascotas.findOne({_id: new ObjectId(id)})
    }
}

export default new MascotasModels()