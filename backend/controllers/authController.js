const User = require('../models/User')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const nodemailer = require('nodemailer')

let otpStore = {}
let resetOtpStore = {}

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})
const signup = async (req, res) => {

    try {

        const { username, email, password } = req.body

        console.log("Email received:", email)

        const existed = await User.findOne({ email })

        if (existed) {
            return res.send('User Already Exists')
        }

        const hashedPassword =
            await bcrypt.hash(password, 10)

        const otp =
            Math.floor(100000 + Math.random() * 900000)

        otpStore[email] = {
            otp,
            username,
            password: hashedPassword
        }

        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'OTP Verification',
            text: `Your OTP is ${otp}`
        })

        console.log("OTP:", otp)
        console.log("Mail sent successfully")
        console.log(info)

        res.send('OTP Sent')

    } catch (error) {

        console.log("Signup Error:")
        console.log(error)

        res.status(500).send(error.message)
    }
}

// const signup = async (req, res) => {

//     const { username, email, password } = req.body

//     const existed = await User.findOne({ email })

//     if (existed) {
//         return res.send('User Already Exists')
//     }

//     const hashedPassword =
//         await bcrypt.hash(password, 10)

//     const otp =
//         Math.floor(100000 + Math.random() * 900000)

//     otpStore[email] = {
//         otp,
//         username,
//         password: hashedPassword
//     }

//     await transporter.sendMail({
//         from: process.env.EMAIL_USER,
//         to: email,
//         subject: 'OTP Verification',
//         text: `Your OTP is ${otp}`
//     })

//     res.send('OTP Sent')
// }

const verifyOtp = async (req, res) => {

    const { email, otp } = req.body

    if (
        !otpStore[email] ||
        otpStore[email].otp != otp
    ) {
        return res.status(400).send('Invalid OTP')
    }

    await User.create({
        username: otpStore[email].username,
        email,
        password: otpStore[email].password
    })

    delete otpStore[email]

    res.send('Account Created')
}

const login = async (req, res) => {

    const { email, password } = req.body

    const user =
        await User.findOne({ email })

    if (!user) {
        return res.send('User Not Found')
    }

    const match =
        await bcrypt.compare(
            password,
            user.password
        )

    if (!match) {
        return res.send('Wrong Password')
    }

    const token = jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1d'
        }
    )

    res.json({ token })
}

const forgotPassword = async (req, res) => {

    const { email } = req.body

    const user =
        await User.findOne({ email })

    if (!user) {
        return res.send('User Not Found')
    }

    const otp =
        Math.floor(100000 + Math.random() * 900000)

    resetOtpStore[email] = otp

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Reset Password OTP',
        text: `Your OTP is ${otp}`
    })

    res.send('Reset OTP Sent')
}

const resetPassword = async (req, res) => {

    const {
        email,
        otp,
        newPassword
    } = req.body

    if (
        !resetOtpStore[email] ||
        resetOtpStore[email] != otp
    ) {
        return res.send('Invalid OTP')
    }

    const hashedPassword =
        await bcrypt.hash(newPassword, 10)

    await User.findOneAndUpdate(
        { email },
        { password: hashedPassword }
    )

    delete resetOtpStore[email]

    res.send('Password Updated')
}

module.exports = {
    signup,
    verifyOtp,
    login,
    forgotPassword,
    resetPassword
}