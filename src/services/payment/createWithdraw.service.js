import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import axios from 'axios'
import ajv from '../../libs/ajv'
import { GetAuthenticationTokenService } from './getAuthToken.service'
import config from '@src/configs/app.config'
import db from '@src/db/models'
import { AMOUNT_TYPE, TRANSACTION_STATUS, TRANSACTION_TYPE } from '@src/utils/constant'
import ServiceBase from '@src/libs/serviceBase'

const constraints = ajv.compile({
    type: 'object',
    properties: {
        amount: { type: ['number'] },
        currency: { type: ['string'] },
        userId: { type: ['number'] },
        address: { type: ['string'] }

    },
    required: ['amount', 'currency']
})

export class WithdrawAmountService extends ServiceBase {
    get constraints() {
        return constraints
    }
    async run() {
        const { address, currency, userId, amount } = this.args
        const transaction = this.context.sequelizeTransaction
        try {
            const wallet = await db.Wallet.findOne({
                where: { ownerId: userId },
                transaction
            })

            if (wallet.amount < amount) throw new AppError(Errors.BALANCE)

            // Make payout
            const { result: token } = await GetAuthenticationTokenService.execute()
            const response = await axios({
                method: 'POST',
                url: config.get('nowPayment.url') + '/v1/payout',
                headers: {
                    'x-api-key': config.get('nowPayment.apiKey'),
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token.token}`
                },
                data: {
                    ipn_callback_url: config.get('app.userBackendUrl') + '/api/v1/payment/get-payment-status',
                    withdrawals: [
                        {
                            address,
                            currency,
                            amount,
                            ipn_callback_url: config.get('app.userBackendUrl') + '/api/v1/payment/get-payment-status'
                        }
                    ]
                }
            })

            const data = response.data?.withdrawals || []

            if (data.length) {
                for (const withdraws of data) {
                    await db.TransactionBanking.create({
                        walletId: wallet.walletId,
                        targetId: wallet.ownerId,
                        transactionId: withdraws.id,
                        transactionType: TRANSACTION_TYPE.WITHDRAW,
                        status: TRANSACTION_STATUS.PENDING,
                        currencyCode: currency.toUpperCase(),
                        amountType: AMOUNT_TYPE.CASH,
                        amount: price_amount,
                        beforeBalance: wallet.amount,
                        paymentProvider: PAYMENT_PROVIDER.NOWPAYMENT,
                        moreDetails: { payout: withdraws }
                    }, { transaction })
                }
            }
            return { success: true }
        } catch (error) {
            console.log(error)
            throw new AppError(Errors.INTERNAL_SERVER_ERROR)
        }
    }
}
