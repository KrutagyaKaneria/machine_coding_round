const express = require('express');
const fs = require('fs');
const path = require("path");

const app = express();
app.use(express.json());

const filePath = path.join(__dirname,"notes.json");

const readNotes = () => {
    if(!fs.existsSync(filePath)){
        fs.writeFileSync(filePath,JSON.stringify([]));
    }
    const data = fs.readFileSync(filePath);
    return  JSON.parse(data)
};

const writeNotes = (notes) => {
    fs.writeFileSync(filePath,JSON.stringify(notes,null,2));
};

app.post("/notes", (req,res) => {
    const { content } = req.body;
    if(!content){
        return  res.status(400).json({messgae: "note content is  required"});
    }

    const notes = readNotes();

    const newNote = {
        id: Date.now(),
        content,
    };

    notes.push(newNote);
    writeNotes(notes);

    res.status(201).json({messgae: "Note added sucessfully",note: newNote});
});

app.get("/notes",(req,res) => {
    const notes = readNotes();
    res.json(notes);
});

app.delete("/notes/:id",(req,res) => {
    const id = Number(req.params.id);

    const notes = readNotes();
    const filteredNotes = notes.filter((note) => note.id !== id);

    if(notes.length === filteredNotes.length){
        return res.status(404).json({ message : "Note not found"});
    }

    writeNotes(filteredNotes);
    res.json({message: "Note deleted successfully"});
});

app.listen(5000, () => {
    console.log("notes api running on port 5000");
})