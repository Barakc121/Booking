import express from 'express'
import Hotel from '../api/models/Hotel'
const router =express.Router()

// crud

// router.post("/" ,async (req,res) =>{
// const newHotel =new Hotel(req.body)
// try{
//     const savedHotel= await newHotel.save()
//     res.status(200).json(savedHotel)
// }catch(error){
// res.status(500).json(error)

// })

export default router