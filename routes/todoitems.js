const router=require('express').Router()
const todoItemModel= require('../models/todoitem.js')


//post
router.post('/api/item',async (req,res)=>{
    try{
        const newitem= new todoItemModel({
            item:req.body.item
        })
        const saveitem= await newitem.save()
        res.status(200).json(saveitem)
    }catch(err){
        res.status(404).json(err)
    }
    
})


//get
router.get('/api/item',async (req,res)=>{
    try {
        const newitems= await todoItemModel.find({})
        res.status(200).json(newitems)
    } catch (error) {
        // console.log(error);
        res.status(404).json(err)
    }
})

//update
router.put('/api/item/:id',async (req,res)=>{
    try {
        const updateitem= await todoItemModel.findByIdAndUpdate(req.params.id,{$set:req.body})
        res.status(200).json(updateitem)
    } catch (error) {
        res.status(404).json(error)
    }
})

//delete
router.delete('/api/item/:id',async (req,res)=>{
    try {
        const deleteitem= await todoItemModel.findByIdAndDelete(req.params.id)
        res.status(200).json(deleteitem)
    } catch (error) {
        res.status(404).json(error)
    }
})



module.exports=router