import express from 'express'
import PaymentController from '@src/rest-resources/controllers/payment.controller'
import { isUserAuthenticated } from '@src/rest-resources/middlewares/isUserAuthenticated'
import requestValidationMiddleware from '@src/rest-resources/middlewares/requestValidation.middleware'
import responseValidationMiddleware from '@src/rest-resources/middlewares/responseValidation.middleware'
import contextMiddleware from '@src/rest-resources/middlewares/context.middleware'
import { validateNowPaymentIPN } from '@src/rest-resources/middlewares/validateIPN.middleware'

const paymentRouter = express.Router()

paymentRouter.route('/create-payment').post(requestValidationMiddleware(), isUserAuthenticated, contextMiddleware(true), PaymentController.createPayment, responseValidationMiddleware())
paymentRouter.route('/get-payment-status').post(contextMiddleware(true), validateNowPaymentIPN, PaymentController.getIPNPaymentStatus)
paymentRouter.route('/withdraw-amount').post(contextMiddleware(true), isUserAuthenticated, PaymentController.withdrawAmount)
paymentRouter.route('/get-currencies').get(contextMiddleware(true), PaymentController.getCurrencies)
paymentRouter.route('/get-conversion').get(contextMiddleware(false), PaymentController.getConversion)


export { paymentRouter }
