const express = require('express');

const userSchema = mongoose.express({
    uname : {
        type: String,
        uniqued : true,
        required :true
    },
    email : {
        type : String,
        unique : true,
        required : true
    },
    password :{
        type : String,
        required : true
    }
})

const user = mongoose.express("user",userModel)

module.exports = book