import mongoose from "mongoose";
class DbClient {
    db;
    constructor(){
        this.connect()
    }
    async connect() {
        // todo lo que esta aqui dentro se ejecutara al acceder a la clase
        const queryString = `mongodb://${process.env.USER_DB}:${process.env.PASSWORD_DB}@${process.env.SERVER_DB}/adopcionDB`;
        await mongoose.connect(queryString)
        
    }
    
    async close() {
        try{
            await mongoose.disconnect();
        }catch(e){
            console.log(e);
        }
    }
}
export default new DbClient();
