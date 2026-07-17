const express = require('express');
const { userRgister, userLogin } = require('../Controller/userauth.controller');

const authRoute = express.Router();


authRoute.post('/register', userRgister);
authRoute.post('/login', userLogin);



module.exports = authRoute;
