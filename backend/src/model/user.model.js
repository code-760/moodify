const mongoose = require('mongoose');

const userSchama = new mongoose.Schema({
  Username: {
    type: String,
   
    unique: [true, 'Username is already present'],
  },
  Email: {
    type: String,
    
    unique: [true, 'Email is already present'],
  },
  password: {
    type: String,
    require: true,
  },
});

const userModel = mongoose.model('user', userSchama);
module.exports = userModel;
