import express from "express"
import rutas from "./rutas/rutas.js"
import {conectarBD} from "./bd/bd.js"

async function conexionBD() {
    await conectarBD()
}

conexionBD()

const app = express()

app.use(express.urlencoded({extended:true}))
app.set("view engine", "ejs")
app.use("/", rutas)

app.use((req,res,next)=>{
    res.status(404).render("404")
})

const PORT = process.env.PORT || 3000
app.listen(PORT,function(){
    console.log("Servidor en http://localhost:"+PORT)
});