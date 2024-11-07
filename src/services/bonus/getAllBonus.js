
import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { pageValidation } from '@src/utils/common'
import { BONUS_TYPE } from '@src/utils/constants/bonus.constants'
import { SUCCESS_MSG } from '@src/utils/success'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'number' },
    limit: { type: 'string', default: 10 },
    pageNo: { type: 'string', default: 1 },
    bonusType: { enum: Object.values(BONUS_TYPE) }
  }
})


export class GetAllBonusService extends ServiceBase {
  get constraints() {
    return constraints
}

  async run() {
    const { limit, pageNo, bonusType } = this.args

    try {
      let query = {}

      const { page, size } = pageValidation(pageNo, limit)
      if (bonusType) query = { ...query, bonusType }

      const bonus = await db.Bonus.findAndCountAll({
        where: query,
        order: [['createdAt', 'ASC']],
        limit: size,
        offset: ((page - 1) * size),
        include:{
          model: db.UserBonus,
          attributes: ['id'],
          as: 'userBonus',
          require: false
        }
      })

      return { bonus, messages: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
