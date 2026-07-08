const jwt = require('jsonwebtoken');

async function authArtist(req, res, next) {

    const token = req.cookies.token

    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role!=='artist'){
            return res.status(403).json({message:"You don't have access"})
        }
    }catch(err){
        console.log(err)
        return res.status(401).json({message:"Unauthorized"})


    }

    next()

}

async function authUser(req, res, next) {

     const token = req.cookies.token

    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role!=='artist' && decoded.role!=='user'){
            return res.status(403).json({message:"You don't have access"})
        }
    }catch(err){
        console.log(err)
        return res.status(401).json({message:"Unauthorized"})


    }

    next()

}
module.exports = { authArtist, authUser }