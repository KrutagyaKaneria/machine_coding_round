const express = require("express");

const app = express();
app.use(express.json());

const USER = {
    email: "krutagyakaneria@gmail.com",
    password:"admin123",
};

app.post("./login",(req,res) => {
    const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            success:false,
            messgae:"email and password are required",
        });
    }
    if(email === USER.email && password === USER.password){
        return  res.status(200).json({
            success: true,
            message: "login sucessfull",
        });
    }

    return res.status(401).json({
        success: false,
        message: "invalid email  or  password"
    });
});

app.listen(5000, () => {
    console.log("dummy login api reunning on port 5000")
});