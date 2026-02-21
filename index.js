const express = require('express');
const bodyParser = require('body-parser');
const env = require('dotenv');
const mongoose = require('mongoose');

env.config();
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (req, res)=>{
    res.json({message: "Hello World"});
})

app.listen(process.env.PORT, async (uri, options)=>{
     //this callback gets executed , once we successfully start the server on the given port
    console.log(`Server started on port ${process.env.PORT}`);
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("MongoDB connection started");
    }catch(err){
        console.log(err);
    }
})