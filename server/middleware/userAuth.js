import jwt from 'jsonwebtoken'

const userAuth=async(req,res,next)=>{
    const {token}=req.cookies;
    if(!token) return res.json({success:false,message:"Not authorised"})
    try{
        const tokendecode=jwt.verify(token,process.env.JWT_SECRET);
        if(tokendecode.id)
        {
           
            req.userId=tokendecode.id;
            next();
        }
        else{
            return res.json({success:false,message:'Not authorised.login again'})
        }
    }
    catch(error)
    {
        res.json({success:false,message:error.message})
    }
}
export default userAuth;