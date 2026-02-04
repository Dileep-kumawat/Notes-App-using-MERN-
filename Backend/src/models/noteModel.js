const mongoose = require("mongoose");

const schema = new mongoose.Schema({
    "title" : String,
    "desc" : String
});

const noteModel = mongoose.model("notes",schema);

module.exports = noteModel;