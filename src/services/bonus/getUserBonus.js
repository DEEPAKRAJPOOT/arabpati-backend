import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { pageValidation } from '@src/utils/common'
import { BONUS_TYPE, USER_BONUS_STATUS_VALUES } from '@src/utils/constants/bonus.constants'
import { SUCCESS_MSG } from '@src/utils/success'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'number' },
    limit: { type: ['string', 'null'] },
    pageNo: { type: ['string', 'null'] },
    status: { enum: Object.values(USER_BONUS_STATUS_VALUES) },
    bonusType: { enum: Object.values(BONUS_TYPE) }
  },
  required: ['userId']
})

export class GetUserBonusService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    let { limit, pageNo, userId } = this.args
    const query = { userId }
    let bonusQuery

    try {
      const { page, size } = pageValidation(pageNo, limit)
      if (this.args.status) query.bonusStatus = this.args.status
      if (this.args.bonusType) bonusQuery = { bonusType: this.args.bonusType }

      const userBonus = await db.UserBonus.findAndCountAll({
        where: { ...query },
        order: [['createdAt', 'DESC']],
        attributes: { exclude: ['updatedAt'] },
        limit: size,
        offset: ((page - 1) * size),
        include: {
          model: db.Bonus,
          as: 'bonus',
          where: bonusQuery,
          attributes: ['id', 'bonusType', 'promotionTitle'],
        },
      })

      if (!userBonus) throw new AppError(Errors.BONUS_NOT_FOUND)

      return { userBonus, messages: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
