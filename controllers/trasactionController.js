const Transaction = require('../models/Transaction')

exports.createTransaction = async(req,res)=>{
    try{
        const transaction = await Transaction.create(req.body)
        res.json({status:true,message:'Transaction created successfully !!'})
    }catch(error){
        console.log('Error while creating :',error.message)
        res.json({status:false,message:'Something went wrong !!'})
    }
}

exports.getTransactions = async(req,res)=>{
    try{
        const { type,category } = req.query
        const filter = {}
        if(type) filter.type = type
        if(category) filter.category = category
        const transactions = await Transaction.find(filter).sort({date:-1})
        res.json({status:true,data:transactions})
    }catch(error){
        console.log('Error while getting transactions :',error.message)
        res.json({status:false,message:'Something went wrong !!'})
    }
}

exports.updateTransaction = async(req,res)=>{
    try{
        const id = req.params.id
        const transaction = await Transaction.findByIdAndUpdate(id,req.body)
        res.json({status:true,message:'Transaction updated successfully !!'})
    }catch(error){
        console.log('Error while updating :',error.message)
        res.json({status:false,message:'Something went wrong !!'})
    }
}

exports.deleteTransaction = async(req,res)=>{
    try{
        const id = req.params.id
        await Transaction.findByIdAndDelete(id)
        res.json({status:true,message:'Transaction deleted successfully !!'})
    }catch(error){
        console.log('Error while deleting :',error.message)
        res.json({status:false,message:'Something went wrong !!'})
    }
}

exports.getAnalytics = async(req,res)=>{
    try{
        
        const summaryPipeline = await Transaction.aggregate([{
            $group:{
                _id:"$type",
                totalAmount:{$sum: "$amount"},
                avgAmount:{$avg: "$amount"},
                count:{$sum: 1}
            }
        }])

        const categoryPipeline = await Transaction.aggregate([{
            $group:{
                _id:{category:"$category",type:"$type"},
                total:{$sum:"$amount"},
                count:{$sum: 1}
            }},
            {
                $project:{
                    _id:0,
                    category:"$_id.category",
                    type:"$_id.type",
                    total:{$round:['$total',2]},
                    count:1
                }
            },
            {$sort:{total: -1}}
        ])

        const summary = {
            totalIncome:0,
            totalExpense:0,
            netBalance:0,
            avgIncome:0,
            avgExpense:0
        }

        summaryPipeline.forEach((item)=>{
            if(item._id === 'income'){
                summary.totalIncome = Number(item.totalAmount.toFixed(2))
                summary.avgIncome = Number(item.avgAmount.toFixed(2))
            } else if(item._id === 'expense'){
                summary.totalExpense = Number(item.totalAmount.toFixed(2))
                summary.avgExpense = Number(item.avgAmount.toFixed(2))
            }
        })

        summary.netBalance = Number(summary.totalIncome - summary.totalExpense).toFixed(2)
        res.json({
            status:true,
            data:{
                summary,
                category:categoryPipeline
            }
        })

    }catch(error){
        console.log('Error while analytics :',error.message)
        res.json({status:false,message:'Something went wrong !!'})
    }
}