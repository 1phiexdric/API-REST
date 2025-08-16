import { MongoClient } from "mongodb";
class DbClient {
    db;
    client;
    constructor() {
        // todo lo que esta aqui dentro se ejecutara al acceder a la clase
        const queryString = `mongodb://${process.env.USER_DB}:${process.env.PASSWORD_DB}@${process.env.SERVER_DB}/adopcionDB`;
        this.client = new MongoClient(queryString);
        this.conection();
    }
    async conection() {
        try {
            await this.client.connect();
            // Asignar la base de datos a una propiedad de la instancia
            // 'this.client.db()' sin argumentos obtiene la base de datos del string de conexión (adopcionDB)
            this.db = this.client.db(); // Se asigna la instancia de la base de datos a this.db para que este disponible en toda la clase
            //db tiene de valor una clase que contiene todos los metodos para interactuar con la bd
            console.log('conectado al servidor');
        }
        catch (e) {
            console.log(e);
        }
    }
    // // Método para obtener la base de datos conectada
    // getDb() {
    //     // Asegurarse de que la conexión ya se haya establecido
    //     if (!this.db) {
    //         console.error('La base de datos no está conectada. Asegúrate de que el método connect() se haya completado.');
    //         throw new Error('Base de datos no disponible.');
    //     }
    //     return this.db;
    // }
    // Método para cerrar la conexión (útil para pruebas o al apagar la aplicación)
    async close() {
        if (this.client) {
            await this.client.close();
            console.log('Conexión a MongoDB cerrada.');
        }
    }
}
export default new DbClient();
