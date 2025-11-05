import mongoose from "mongoose"
import'dotenv/config'
export async function conectarBD(){
    try{
        const conexion = await mongoose.connect(process.env.SECRET_MONGO);
        console.log("Conexion establecida con Atlas")
    }
    catch(err){
        console.log("Error "+err)
    }

}
