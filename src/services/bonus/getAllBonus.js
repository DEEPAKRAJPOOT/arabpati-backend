
import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'
import { pageValidation } from '@src/utils/common'
import { SUCCESS_MSG } from '@src/utils/success'

export class GetAllBonusService extends ServiceBase {
  async run () {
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
        include: {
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
