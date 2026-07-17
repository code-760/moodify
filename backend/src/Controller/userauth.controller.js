const bcrypt = require('bcrypt');
const userModel = require('../model/user.model');
const jwt = require('jsonwebtoken');
const redis = require('../config/blacklisting');

const userRgister =async (req, res)=>{

  const {Username,Email,password}=req.body

  const hase= bcrypt.hashSync(password,10)

  isuserExist= await userModel.findOne({
    $or:[
      {Username:Username},
      {Email:Email}
    ]
  })

  if(isuserExist){
    return res.status(400).json({
      message:"user already exist"
    })
  }

  

  const data= await userModel.create({
    Username,
    Email,
    password:hase
  })




  const token =  jwt.sign({id:data._id},process.env.JWT_SECRET,{expiresIn:"1h"})

  res.cookie('tokan', token);


   
  res.status(200).json({
    message:"user register successfully",
    data:data,
    token:token
  })

}


const userLogin = async (req,res)=>{


  const { Username, password, Email } = req.body;

  const isuserlogin = await userModel.findOne({
    $or: [{ Username: Username }, { Email: Email }],
  });

  if (!isuserlogin) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  const isMatch = await bcrypt.compare(password, isuserlogin.password);

  if (!isMatch) {
    return res.status(400).json({
      message: "Invalid credentials"
    });
  }

  const token = jwt.sign({ id: isuserlogin._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

  res.cookie('tokan', token);

  res.status(200).json({
    message: "User logged in successfully",
    data: isuserlogin,
    token: token
  });

}

const logout =async (req, res) => {

   const token = req.cookies.token;

  res.clearCookie('token');

await redis.set(token, Date.now().toString(), "EX", 60 * 60)
  
  res.status(200).json({
    message: 'User logged out successfully'
  });
}

module.exports={userRgister,userLogin,logout}
