const express = require("express");
const dotenv = require("dotenv").config();

const app = express();

const port = process.env.PORT;


app.use("/api/contacts", require("./routes/contactRoutes"));

app.listen("5000",()=> {
    console.log(`Server running on port ${port}`);
});