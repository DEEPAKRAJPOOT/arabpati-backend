import { sendResponse } from '@src/helpers/response.helpers'
import Logger from '@src/libs/logger'
import { CreatePaymentService, GetPaymentIPNService, GetPaymentCurrencyService, GetCurrencyConversionService } from '@src/services/payment'
import { WithdrawAmountService } from '@src/services/payment/createWithdraw.service'

export default class PaymentController {
    /**
     * Controller method to handle the request for /hello path
     *
     * @static
     * @param {object} req - object contains all the request params sent from the client
     * @param {object} res - object contains all the response params sent to the client
     * @param {function} next - function to execute next middleware
     * @memberof PaymentController
     */
    static async createPayment(req, res, next) {
        try {
            const { result, successful, errors } = await CreatePaymentService.execute(req.body, req.context)
            sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
        } catch (error) {
            next(error)
        }
    }

    static async getIPNPaymentStatus(req, res, next) {
        try {
            Logger.info("===getIPNPaymentStatus===== ", { message: JSON.stringify(req.body) })
            const { result, successful, errors } = await GetPaymentIPNService.execute(req.body, req.context)
            console.log(result, successful, errors, "===")
            sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
            // res.json(result.result)
        } catch (error) {
            console.log(error)
            next(error)
        }
    }

    static async getCurrencies(req, res, next) {
        try {
            const { result, successful, errors } = await GetPaymentCurrencyService.execute(req.query, req.context)
            sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
        } catch (error) {
            next(error)
        }
    }

    static async getConversion(req, res, next) {
        try {
            const { result, successful, errors } = await GetCurrencyConversionService.execute(req.query, req.context)
            sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
        } catch (error) {
            next(error)
        }
    }

    static async withdrawAmount(req, res, next) {
        try {
            const { result, successful, errors } = await WithdrawAmountService.execute(req.body, req.context)
            sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
        } catch (error) {
            next(error)
        }
    }

}
