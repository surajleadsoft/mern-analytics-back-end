const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
    title:{
        type:String,
        required:[true,'Title is required'],
        trim:true,
        maxLength:[100,'Title cannot exceed 100 characters']
    },
    amount:{
        type:Number,
        required:[true,'Amount is required'],
        min:[0.01,'Amount must be greater than 0.01']
    },
    type:{
        type:String,
        enum:['expense','income'],
        required:[true,'Type must be income or expense']
    },
    category:{
        type:String,
        enum:['Salary','Freelance','Rent','Utilities','Food','Tech','Others'],
        required:[true,'Category is required']
    },
    date:{
        type:Date,
        default:Date.now
    }
})

module.exports = mongoose.model('Transaction',transactionSchema)