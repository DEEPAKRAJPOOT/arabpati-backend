import { Op } from 'sequelize'
import ajv from '@src/libs/ajv'
import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'
import { pageValidation } from '@src/utils/common'
import { ACTION_TYPE } from '@src/utils/constants/casino.constants'


const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'number' },
    limit: { type: ['string', 'null'] },
    pageNo: { type: ['string', 'null'] },
    startDate: { type: ['string', 'null'] },
    endDate: { type: ['string', 'null'] },
    actionType: { enum: Object.values(ACTION_TYPE) },
  },
  required: ['userId']
})

export class GetCasinoTransactionService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const { limit, pageNo, userId, startDate, endDate, actionType } = this.args

    try {
      let query = { userId }
      const { page, size } = pageValidation(pageNo, limit)

      if (startDate && endDate) {
        query =
        {
          ...query,
          [Op.and]: [
            db.Sequelize.where(db.Sequelize.fn('date', db.Sequelize.col('CasinoTransaction.created_at')), '>=', new Date(startDate)),
            db.Sequelize.where(db.Sequelize.fn('date', db.Sequelize.col('CasinoTransaction.created_at')), '<=', new Date(endDate))
          ]
        }
      }

      if (actionType) query = { ...query, actionType: { [Op.eq]: actionType.toLowerCase() } }

      const casinoTransaction = await db.CasinoTransaction.findAndCountAll({
        where: query,
        include: [
          {
            model: db.CasinoGame,
            attributes: ['name']
          }
        ],
        limit: size,
        offset: ((page - 1) * size),
        attributes: {
          exclude: ['moreDetails', 'updatedAt']
        },
        order: [['createdAt', 'DESC']]
      })

      return { casinoTransaction, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
