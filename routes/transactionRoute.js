const express = require('express')
const router = express.Router()
const transactionController = require('../controllers/trasactionController')

router.post('/create',transactionController.createTransaction)
router.get('/get',transactionController.getTransactions)
router.put('/update/:id',transactionController.updateTransaction)
router.delete('/delete/:id',transactionController.deleteTransaction)
router.get('/analytics',transactionController.getAnalytics)

module.exports = router