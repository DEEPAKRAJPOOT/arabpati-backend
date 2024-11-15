import { Errors } from '@src/errors/errorCodes'
import { AppError } from '@src/errors/app.error'
import db from '@src/db/models'
import { SUCCESS_MSG } from '@src/utils/success'
import ServiceBase from '@src/libs/serviceBase'
import { filterByDate, pageValidation } from '@src/utils/common'

export class GetUserTransactionsService extends ServiceBase {
  async run () {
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
