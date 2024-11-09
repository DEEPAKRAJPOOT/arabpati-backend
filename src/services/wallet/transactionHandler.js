import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { AMOUNT_TYPE, ROLE } from '@src/utils/constant'
import { getPrimaryCurrencyAmount } from '@src/utils/common'

const schema = {
  type: 'object',
  required: ['sourceUser', 'options', 'transactionType', 'addAmount']
}

const constraints = ajv.compile(schema)

export class TransactionHandlerService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    const {
      adminDetails, sourceUser, transaction, amountType, addAmount, conversionRate, status, transactionType, paymentTransactionId,
      paymentTransactionName, paymentProvider, moreDetails, options, isSuccess, beforeBalance
    } = this.args

    try {
      if (!sourceUser.wallet) return { err_type: 'BadData', err: 'Wallet not exists', success: false }

      let balance = beforeBalance
      let rate = conversionRate
      let actioneeData

      if (adminDetails) {
        actioneeData = {
          actioneeType: adminDetails.role,
          actioneeId: adminDetails.id,
          actioneeName: adminDetails.name
        }
      } else {
        actioneeData = {
          actioneeType: ROLE.USER,
          actioneeId: sourceUser.userId,
          actioneeName: sourceUser.firstName + ' ' + sourceUser.lastName
        }
      }

      if (amountType && amountType === AMOUNT_TYPE.NON_CASH) {
        balance = Math.abs(sourceUser.wallet.nonCashAmount.toFixed(2))
      } else {
        if (!beforeBalance) balance = Math.abs(sourceUser.wallet.amount.toFixed(2))
      }

      const primaryCurrency = await getPrimaryCurrencyAmount({ currencyCode: sourceUser.wallet.currencyCode, amount: addAmount })
      if (!conversionRate) rate = primaryCurrency.conversionRate

      const transactionDetails = {
        ...actioneeData,
        targetId: sourceUser.userId,
        walletId: sourceUser.wallet.walletId,
        amount: addAmount,
        currencyCode: sourceUser.wallet.currencyCode,
        beforeBalance: balance,
        primaryCurrencyAmount: primaryCurrency.amount,
        countryCode: sourceUser.countryCode,
        transactionType,
        transactionDateTime: (new Date()).toISOString(),
        conversionRate: rate,
        isSuccess,
        paymentTransactionId,
        paymentProvider,
        amountType,
        status,
        moreDetails
      }

      const transactionBanking = await db.TransactionBanking.create({ ...transactionDetails }, { transaction, options })

      return { err: null, success: true, transactionBanking }
    } catch {
      return { err_type: 'Internal', err: 'Something went wrong', success: false }
    }
  }
}
