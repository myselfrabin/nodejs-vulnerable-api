const express = require('express')


const app= express() // yati garda server create vayo app.js ko kaam sakiyo

// ava yaslai export gardim taki bahira server.js ma use huna paus

app.use(express.json())


app.get('/',(req,res)=>{

	res.send('This is the homepage of API')
})


const notes = [] // note banako aaila empty array dee rako xu

app.post('/notes',(req,res)=>{

	console.log(req.body)
        notes.push (req.body)
	res.send('notes created');
})

app.get('/notes',(req,res)=>{

     res.send(notes)

})

// create a api so that client can delete the notes 

app.delete('/notes/:index',(req,res)=>{

	const deletedNotes = delete notes[req.params.index]
	console.log(notes)

	//const top_delete = notes.pop()
	res.status(204).send('204 Notes deleted successfully'); // deleted only single items
})


// patch the note i.e update hai 

app.patch('/notes/:index',(req,res)=>{
    console.log("The patch route triggered")
    const index = req.params.index
    if(notes[index]&&req.body.About)
    {
        notes[index].About=req.body.About
        res.status(204).send("The note updated successfully")
    }
    else{
        res.status(404).send("Try again babu")
    }
})

module.exports = app 
