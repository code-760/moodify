const express = require('express');
const authRoute = require('./router/auth.Router');
const app = express();
const cookieparser = require('cookie-parser');
const cors =require("cors");
const SongRouter = require('./router/song.Router');

app.use(express.json())
app.use(
  cors({
    credentials: true,
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  }),
);



app.use("/auth",authRoute)
app.use("/songs",SongRouter)



module.exports = app;
