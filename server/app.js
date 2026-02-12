// Importing Modules/ we are importing three tools here
//Express creats a server, morgan logs requests, and path handles file path safely
const express = require('express');
const morgan = require("morgan");
const path = require("path");
 
//import the Top Spots data/ this is to load data.json file into memory. 
// if you miss this part the data rout has nothing to share when visit the rout

const topSpots = require("./data.json");
//now create the express app/ this is to create the server application
const app = express();

//Morgan logging Middleware
app.use(morgan("dev")); // everytime someone makes a request, Morgan logs it

//static file serving/ this tells express if sm/o asking for files. to look inside the public folder
// this it so serve the front end. without it no HTML will load and browser shows error
app.use(express.static(path.join(__dirname, "..", "public")));

//route for data/ we define a route when someone goeas to GET/ data.
// it responds with status code 200(success) Json data(top Spots)
app.get("/data", (req, res)=> {
    res.status(200).json(topSpots);
});
//exporting the app
module.exports = app; // the test files do const app = require("../app"); if we dont export:
//tests cannnot access the server, and tests fail


