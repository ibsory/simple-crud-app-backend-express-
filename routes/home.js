const express = require('express')

router = express.Router()

//Mettre la page d'acceuil
router.get('/',(req,res)=>{
    
    res.send('<h1>Bienvenue dans la page dacceuil</h1>')
})


module.exports=router;