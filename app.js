const express = require("express");
const mongoose = require("mongoose");
const productRoute= require("./routes/product.route")
const app = express()
const PORT = 3000;

//middlewere
app.use(express.json());
app.use(express.urlencoded({extended:false}));

//routes
app.use("/api/products",productRoute);

app.get("/",(req,res)=>{
    res.send("<h1>Bonjour ! c'est un simple serveur api backend</h1>")
})

mongoose.connect("mongodb+srv://admin:admin@backenddb.gydis4f.mongodb.net/Node-API?appName=BackendDB ")
.then(()=>{
    console.log("Connect to database")
})
.catch((error)=>{
    console.log("Connect failed !");
    console.error("Détail de l'erreur :", error.message);
});

app.listen(PORT,()=>{
    console.log(`Serveur en cours a ladresse http://localhost:${PORT}`)
})