const express = require('express');
const { updolesong, getssong } = require('../Controller/song.controller');
const upload = require('../Middleware/melter.middleware');
const { identifyuser } = require('../Middleware/tokan.middleware');


const SongRouter=express.Router()


SongRouter.post("/uplodesongs",upload.single("song"),updolesong)
SongRouter.get("/getsong",getssong)


module.exports=SongRouter
