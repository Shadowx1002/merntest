import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

export async function getProducts(req,res){
    try{
        if(isAdmin(req)){
            const Products =await Product.find()
             res.json(Products)
        }else{
            const Products =await Product.find({isAvailable:true})
            res.json(Products)
        }
    


    }   catch(err){
        res.json(
            {
                message: "err.message"
            }
        )

    } 

}
export function saveProducts(req,res){
    
    if(!isAdmin(req)){
        res.json(
            {
                message: "You need to be admin to add products"
            }
        )
        return

    }
    

    const product=new Product(
        req.body
    );
    product.save().then(
        ()=>{
            res.json({
                message: 'Product added successfully'
            })
        }
    )
}

export async function deleteProducts(req,res){
    if(!isAdmin(req)){
        res.json(
            {
                message: "You need to be admin to delete products"
            }
        )
        return

    }
    try{
            await Product.deleteOne({productID:req.params.productID})
            res.json({
                message: "Product deleted successfully"
            })
    }catch(err){
        res.status(500).json({
            message: err.message
        })

    }
}

