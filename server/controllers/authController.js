import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken';
import userModel from '../models/userModel.js';
import transporter from '../config/nodemailer.js'
import { EMAIL_VERIFY_TEMPLATE ,PASSWORD_RESET_TEMPLATE} from '../../client/src/assets/auth-assets/emailTemplates.js';
export const register = async(req,res)=>{
    const {name,email,password}=req.body;
    if(!name || !email || !password)
    {
        return res.json({success:false,message:'Missing Details'})
    }
    try{
        const existingUser=await userModel.findOne({email});
        if(existingUser)
        {
            return res.json({sucess:false,message:"User already exists"});
        }

        const hashedPassword=await bcrypt.hash(password,10);

        const user =new userModel({name,email,password:hashedPassword});
        await user.save();

        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn: '7d'});

        res.cookie('token',token,{
            httpOnly:true,
            secure: process.env.NODE_ENV === 'production',
            sameSite : process.env.NODE_ENV === 'production' ? 'none':'strict',
            maxAge:7 * 24 * 60 * 60 * 1000
        });

        //sending welcome email
        const mailOptions={
            from:process.env.SENDER_EMAIL,
            to:email,
            subject:'Successfully Registered to QuickShow',
            text: `Welcome to QuickShow ${name}.Your account has been added by Email: ${email} `
        }
        try {
            let info = await transporter.sendMail(mailOptions);
            console.log("Email Sent: ", info);
            return res.json({ success: true, info });
        } catch (err) {
            console.error("Email error: ", err);
            return res.json({ success: false, message: err.message });
        }


    }
    catch(error)
    {
        res.json({success:false,message:error.message})
    }
}

export const login=async (req,res)=>{
    const {email,password}=req.body;
    
    if(!email || !password)
    {
        return res.json({success:false,message:'Email and Password Required'})
    }

    try{
        const user=await userModel.findOne({email})
        if(!user)
        {
            return res.json({success:false,message:'Invalid email'})
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch)
        {
            return res.json({success:false,message:'Invalid Password'})
        }

        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn: '7d'});

        res.cookie('token',token,{
            httpOnly:true,
            secure: process.env.NODE_ENV === 'production',
            sameSite : process.env.NODE_ENV === 'production' ? 'none':'strict',
            maxAge:7 * 24 * 60 * 60 * 1000
        });
        return res.json({success:true});

    }
    catch(error)
    {
        return res.json({success:false,message:error.message})
 
    }
}

export const logout=async(req,res)=>{
    try{
        res.clearCookie('token',{
             httpOnly:true,
            secure: process.env.NODE_ENV === 'production',
            sameSite : process.env.NODE_ENV === 'production' ? 'none':'strict'
        })

        return res.json({success:true,message:"Logged Out"})
    }
    catch(error)
    {
        return res.json({success:false,message:error.message})
    }
}

export const sendVerifyOtp=async(req,res)=>{
    try{
        
        const user=await userModel.findById(req.userId);
        if(!user)
        {
            return res.json({success:false,message:"User not found rey"})
        }
         if(user.isAccountVerified){
            return res.json({success:false,message:"Account already verified"})
         }
         const otp=String(Math.floor(100000+Math.random()*900000));
         user.verifyOtp=otp;
         user.verifyOtpExpireAt=Date.now()+24*60*60*1000;

         await user.save();

          const mailOptions={
            from:process.env.SENDER_EMAIL,
            to:user.email,
            subject:'Account Verification OTP',
            // text: `Welcome to QuickShow ${user.name}.Your otp was ${otp}.`
            html:EMAIL_VERIFY_TEMPLATE.replace("{{otp}}",otp).replace("{{email}}",user.email)
        }
        await transporter.sendMail(mailOptions);
        res.json({success:true,message:'Verification OTP sent to mail'})
    }
    catch(error){
       res.json({success:false,message:error.message})
    }
}

export const verifyEmail=async(req,res)=>{
    const {otp}=req.body;
    if(!otp)
    {
        return res.json({success:false,message:'Missing otp'})
    }
   if(!req.userId){
        return res.json({success:false,message:'Missing userid'})
    }
    try{
        const user=await userModel.findById(req.userId);
        if(!user)
        {
            return res.json({success:false,message:'User not found'})
        }
        if(user.verifyOtp === '' || user.verifyOtp!==otp)
        {
            return res.json({success:false,message:"Invalid OTP"})
        }
        if(user.verifyOtpExpireAt<Date.now())
        {
            return res.json({success:false,message:'OTP expired'})
        }
        user.isAccountVerified=true;
        //cleaning otp details after used
        user.verifyOtp='';
        user.verifyOtpExpireAt=0;
        await user.save()
        return res.json({success:true,message:'Email verified successfully'})
    }
    catch(error)
    {
        res.json({success:false,message:error.message})
    }

}

export const isAuthenticated=async(req,res)=>{
    try{
        return res.json({success:true})
    }
    catch(error)
    {
         res.json({success:false,message:error.message})
    }
}
//send otp to reset password
export const sendResetOtp=async(req,res)=>{
    const {email}=req.body;
    if(!email) return res.json({success:false,message:"email required"})
    try{
        const user=await userModel.findOne({email});
        if(!user) return res.json({success:false,message:"no user with this email"})
        const otp=String(Math.floor(100000+Math.random()*900000))
        user.resetOtp=otp;
        user.resetOtpExpireAt=Date.now()+15*60*1000;
        await user.save();

        const mailOption={
            from:process.env.SENDER_EMAIL,
            to:user.email,
            subject:'OTP for reset password',
            // text:`Here is your OTP ${otp} to reset your password`
            html:PASSWORD_RESET_TEMPLATE.replace("{{otp}}",otp).replace("{{email}}",user.email)

        }
        await transporter.sendMail(mailOption)
        return res.json({success:true,message:"OTP sent to reset password"})
    }
    catch(error)
    {
         res.json({success:false,message:error.message})
    }
}

export const resetPassword=async(req,res)=>{
    const {email,otp,newpassword}=req.body;
    if(!email || !otp || !newpassword) return res.json({success:false,message:"EMail,OTP,Password required"})
    try{
        const user=await userModel.findOne({email});
        if(!user) return res.json({success:false,message:"not found user"})
        if(user.resetOtp ==="" || user.resetOtp!== otp) return res.json({success:false,message:"Invalid OTP for reset"})
        if(user.resetOtpExpireAt<Date.now()) return res.json({success:false,message:"OTP expired"})
        const hashedPassword=await bcrypt.hash(newpassword,10);
        user.password=hashedPassword
        user.resetOtp=''
        user.resetOtpExpireAt=0
        await user.save()
        return res.json({success:true,message:"successfuly reset of password"})
    }
    catch(error)
    {
         res.json({success:false,message:error.message})
    }
}
