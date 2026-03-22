const express = require("express");
const router = express.Router();
const {getProducts, getProduct, createProduct, updateProduct, deleteProduct}=require("../controllers/product.controllers");

//voir tous les produits
router.get("/",getProducts);   

//Voir un produit par son Id
router.get("/:id",getProduct);

//Ajouter un produit
router.post("/", createProduct);

//Mettre à jour un product
router.put("/:id", updateProduct);

//Supprimer un produit
router.delete("/:id", deleteProduct);

module.exports=router;