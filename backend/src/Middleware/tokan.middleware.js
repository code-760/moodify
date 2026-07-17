
const jwt = require('jsonwebtoken');
const redis = require('../config/blacklisting');


const identifyuser=async(req,res)=>{

  const token = req.cookies.token;


  if(!tokan){
    return res.status(401).json({
      message: 'Token not provided',
    }); 
  }

   const isTokenBlacklisted = await redis.get(token);

   if (isTokenBlacklisted) {
     return res.status(401).json({
       message: 'Invalid token',
     });
   }

  let decoded; 

  
    try {
       decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = decoded;

      next();
    } catch (err) {
      return res.status(401).json({
        message: 'Invalid token',
      });
    }

} 

module.exports={identifyuser}
