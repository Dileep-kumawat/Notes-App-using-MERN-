const express = require("express")
const noteModel = require("./models/noteModel");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("./public"));

app.get("/api/notes", async (req, res) => {
    const notes = await noteModel.find();

    res.status(200).json({
        "message": "The notes are fetched successfully",
        notes
    });
});

app.post("/api/notes", async (req, res) => {
    const { title, desc } = req.body;

    const note = await noteModel.create({
        title,
        desc
    });

    res.status(201).json({
        "message": "The note is created successfully",
        note
    });
});

app.delete("/api/notes/:id", async (req, res) => {
    const response = await noteModel.findByIdAndDelete(req.params.id);

    res.status(200).json({
        "message": "The note is deleted successfully",
        response
    });
});

app.put("/api/notes/:id", async (req, res) => {
    const response = await noteModel.findByIdAndUpdate(req.params.id, req.body);

    res.status(200).json({
        "message": "The note is updated successfully",
        response
    });
});

module.exports = app;