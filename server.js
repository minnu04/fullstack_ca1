const express=require('express')
const cors=require('cors')
const app=express()
require('dotenv').config()

app.use(cors())
app.use(express.json())

const port=process.env.PORT|| 2204;

app.get('/',(req,res)=>{
    res.status(200).json("HII");
})

app.post('/data',(req,res)=>{
    try {
        const{name,Email,Password,DateOfBirth }=req.body
        if(!name){
            return res.status(400).json({message:"Username cannot be empty"})
        }
        else if(!Email){
            return res.status(400).json({message:"Email cannot be empty"})
        }
        else if(!Password || Password>8 && Password<16){
            return res.status(400).json({message:"Password length should be greater than 8 or less than equal to 16"})
        }
        else{
            res.status(200).json({name,Email,Password,DateOfBirth})
        }
    } catch (error) {
        console.log(error);
    }
})
app.listen(port,()=>{
    console.log(`Server is running on port http://localhost:${port}`)
})