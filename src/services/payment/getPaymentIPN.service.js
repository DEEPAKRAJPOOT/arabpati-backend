import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import ajv from '../../libs/ajv'
import db from '@src/db/models'
import { AMOUNT_TYPE, PAYMENT_PROVIDER, TRANSACTION_STATUS, TRANSACTION_TYPE } from '@src/utils/constant'
import ServiceBase from '@src/libs/serviceBase'
import { NOWPAYMENT_WEBHOOK_STATUS, NOWPAYMENT_WEBHOOK_MAPPING } from '@src/utils/constants/payment.constants'

// const schema = {
//     type: 'object',
//     properties: {
//         price_amount: { type: ['number'] },
//         id: { type: ['number'] },
//         pay_amount: { type: ['number'] },
//         price_currency: { type: ['string'] },
//         payment_id: { type: ['number', 'string'] },
//         parent_payment_id: { type: ['number', 'string'] },
//         order_id: { type: ['number', 'null'] },
//         payment_status: { type: ['string'] },
//         pay_address: { type: ['string'] },
//         purchase_id: { type: ['string'] },
//         payment_status: { type: ['string'] },
//         fee: { type: ['object', 'null'] },
//         actually_paid_at_fiat: { type: ['number', 'null'] }
//     },
//     // required: ['payment_status']
// }

// const constraints = ajv.compile(schema)

export class GetPaymentIPNService extends ServiceBase {
    // get constraints() {
    //     return constraints
    // }
    async run() {
        const { id, payment_status, payment_id, parent_payment_id, order_id, pay_address, price_amount, pay_amount, price_currency, purchase_id, actually_paid, actually_paid_at_fiat, pay_currency } = this.args
        const transaction = this.context.sequelizeTransaction

        try {
            // deposit/payment case
            if (order_id || payment_id) {
                if (payment_status === NOWPAYMENT_WEBHOOK_STATUS.WAITING) return { success: true }
                const user = await db.UserDepositAddress.findOne({
                    where: { userId: order_id.split('-')[1], currencyCode: pay_currency }
                })

                const checkTransaction = await db.TransactionBanking.findOne({
                    where: { transactionId: (payment_id).toString(), status: TRANSACTION_STATUS.SUCCESS, transactionType: TRANSACTION_TYPE.DEPOSIT },
                    transaction
                })
                if (checkTransaction) return { status: 200, message: "Transaction already processed." }

                const wallet = await db.Wallet.findOne({
                    where: { ownerId: user.userId },
                    transaction
                })
                const findTransaction = await db.TransactionBanking.findOne({
                    where: { transactionId: (payment_id).toString() },
                    transaction
                })
                if (!findTransaction) {
                    const data = await db.TransactionBanking.create({
                        walletId: wallet.walletId,
                        targetId: wallet.ownerId,
                        transactionId: payment_id,
                        transactionType: TRANSACTION_TYPE.DEPOSIT,
                        status: NOWPAYMENT_WEBHOOK_MAPPING[payment_status],
                        currencyCode: pay_currency.toUpperCase(),
                        amountType: AMOUNT_TYPE.CASH,
                        amount: actually_paid,
                        beforeBalance: wallet.amount,
                        paymentProvider: PAYMENT_PROVIDER.NOWPAYMENT,
                        moreDetails: { ...this.args }
                    }, { transaction })
                } else {
                    findTransaction.status = NOWPAYMENT_WEBHOOK_MAPPING[payment_status]
                    await findTransaction.save({ transaction })
                }
                if (payment_status === NOWPAYMENT_WEBHOOK_STATUS.PARTIALLY_PAID || payment_status === NOWPAYMENT_WEBHOOK_STATUS.FINISHED || payment_status === NOWPAYMENT_WEBHOOK_STATUS.CONFIRMED) {
                    findTransaction.status = TRANSACTION_STATUS.SUCCESS
                    wallet.amount += price_amount
                    await findTransaction.save({ transaction })
                    await wallet.save({ transaction })
                }
                return { success: true }
            }
            // withdrawal case
            else if (id) {
                const paymentTransaction = await db.Transaction.findOne({
                    where: { transactionId: id.toString() },
                    transaction
                })
                if (!paymentTransaction) return { status: 200, message: "Withdraw ID do not exists." }
                const userId = paymentTransaction.userId
                const wallet = await db.Wallet.findOne({
                    where: { userId }
                })
                await paymentTransaction.set({ status: payment_status, address: pay_address, moreDetails: { ...paymentTransaction.moreDetails, webhook: this.args } }).save({ transaction })
                if (payment_status === TRANSACTION_STATUS.FAILED || payment_status === TRANSACTION_STATUS.PARTIALLY_PAID) {
                    await wallet.set({ amount: wallet.amount - pay_amount }).save({ transaction })
                }
            }

            return { success: true }
        } catch (error) {
            console.log(error)
            throw new AppError(Errors.INTERNAL_SERVER_ERROR)
        }
    }
}
