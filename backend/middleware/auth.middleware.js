const jwt = require("jsonwebtoken");

const secretKey = process.env.SECRET_KEY;

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  
  if (!token) {
    return res.status(401).json({ message: "Unaothorized" });
  }
  try {
    const decoded = jwt.verify(token, secretKey);
    if(decoded){
        req.body.userId = decoded.userId;
next()
    }else{
        res.status(401).json({ message: "login first" });
    }
    
    
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = authMiddleware;