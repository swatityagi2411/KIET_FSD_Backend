const {body} =require("express-validator")


const registerValidate=[
body('email').isString().trim().isEmpty()
.withMessage('Email field cant be empty').
isEmail().withMessage("Provide valid email"),

body('password').isString().withMessage("password require to be a string").isLength({min:6, max:12}).withMessage("Minimum 6 characters are required").
isEmpty().withMessage("Cant be empty")
]

const loginValidate=[

]

module.exports={registerValidate,loginValidate}


