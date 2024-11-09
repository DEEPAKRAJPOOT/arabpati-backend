import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import ajv from '@src/libs/ajv'
import db from '@src/db/models'
import { SUCCESS_MSG } from '@src/utils/success'
import ServiceBase from '@src/libs/serviceBase'
import { filterByDate, pageValidation } from '@src/utils/common'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'number' },
    limit: { type: ['string', 'null'] },
    pageNo: { type: ['string', 'null'] },
    startDate: { type: ['string', 'null'] },
    endDate: { type: ['string', 'null'] },
    transactionType: { enum: ['bonus', 'deposit', 'withdraw', '', 'null', 'all', 'addMoney', 'removeMoney', 'addMoneyInternal', 'removeMoneyInternal', 'depositInternal', 'withdrawInternal', 'commision', 'bonusReferral'] },
    search: { type: ['string', 'null'] }
  },
  required: ['userId']
}

const constraints = ajv.compile(schema)

export class GetUserTransactionsService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const { limit, pageNo, userId, startDate, endDate, transactionType } = this.args

    try {
      let query = { targetId: userId }
      const { page, size } = pageValidation(pageNo, limit)
      if (startDate && endDate) query = filterByDate(query, startDate, endDate)
      if (transactionType && transactionType !== 'all') query = { ...query, transactionType }

      const transactions = await db.TransactionBanking.findAndCountAll({
        order: [['createdAt', 'DESC']],
        where: query,
        limit: size,
        offset: ((page - 1) * size)
      })

      if (!transactions) throw new AppError(Errors.TRANSACTION_NOT_FOUND)

      return { transactions, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
