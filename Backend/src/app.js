const express = require("express")
const app = express()
const path = require("path")
const cors = require("cors")
const notesModel = require("./models/notes.model")
app.use(express.json())
app.use(cors())
app.use(express.static("./public"))
app.post("/api/notes",async(req,res)=>{
    const{title, description} = req.body
    const notes = await notesModel.create({
        title,description
    })
    res.status(201).json({
        message :"notes are created sucessfully",
        notes
    })
})
app.get("/api/notes",async(req,res)=>{
    const notes = await notesModel.find()

    res.status(200).json({
        message:"notes fetch sucessfully",
        notes
    })
})
app.delete("/api/notes/:id",async(req,res)=>{
    const id = req.params.id;
    const notes = await notesModel.findByIdAndDelete(id)
    res.status(200).json({
        message:"notes deleted sucessfully",
        notes
    })
})
app.patch("/api/notes/:id", async(req,res)=>{
    const id = req.params.id;
    const {description} = req.body
     const notes = await notesModel.findByIdAndUpdate(id,{description})
     res.status(200).json({
        message:"notes updated successfully",
        notes
     })
})
app.use("*name",(req,res)=>{
    res.sendFile(path.join(__dirname,"..","/public/index.html"))

})


module.exports = app
