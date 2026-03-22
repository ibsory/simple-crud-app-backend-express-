const express = require('express')

router = express.Router()

//ajout de fonctionnalité du CRUD a client
router.get('/voir',(req,res)=>{
    res.send('<h2>Voir les informations du client</h2>')
})

router.post('/ajouter',(req,res)=>{
    res.send('Ajouter un nouveau un client')
})

router.put('/modifier',(req,res)=>{
    res.send('modifier un client')
})

router.delete('/client/supprimer',(req,res)=>{
    res.send('supprimer un client')
})

module.exports=router;

