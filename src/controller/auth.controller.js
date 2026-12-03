// import { json } from "express";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";


// resiter user
export async function registerUser(req, res) {
    const { username, email, password} = req.body;

    const isUserExists = await userModel.findOne({ $or: [{username}, {email}]});

    if(isUserExists) {
        return res.status(400).json({
            message: "User already Exists"
        })
    };

    const user  = await userModel.create({
        username,
        email,
        password: await bcrypt.hash(password, 10)
    });

    const token = jwt.sign({id: user._id, username: user.username, email: user.email},
        process.env.JWT_SECRET,
        {
            expiresIn : "1d"
        }
    )

    res.cookie("token", token, {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24
    })

    res.status(201).json({
        message: "User resister successfully", 
    });

};


// user detailes
export async function getCurrentUser(req, res) {
    // console.log("cookies: ", req.cookies);
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({message: "unauth... token mis"})
        };

        const decode = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decode);
    

        const user = await userModel.findById(decode.id);


        if(!user) {
            return res.status(404).json({message: "user not found"})
        };

        return res.status(200).json({
            message: "current user featch",
            user,
        });
        }catch (error) {
            return res.status(401).json({
                message: "invalid token", 
                error: error.message
            })
        }

    // const user = await userModel.findById(decode.id);
    // res.status(200).json({
    //     message: "Current user featch",
    //     user
    // })
}


// login user
export async function loginUser(req, res) {
    const {email, password} = req.body;

    const user = await userModel.findOne({email});

    if (!user) {
        return res.status(404).json({message: "User not Found"})
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) {
        return res.status(401).json({message: "Incorrect Pasword!"})
    }

    const token = jwt.sign({id: user._id, username: user.username, email: user.email},
        process.env.JWT_SECRET,
        {
            expiresIn : "1d"
        }
    )

    res.cookie("token", token, {
        httpOnly: true,
        maxAge: 1000* 60* 60* 24
    })

    res.status(200).json({
        message: "User logged in successfully",
    })
}