import { Errors } from '@src/errors/errorCodes'
import { AppError } from '@src/errors/app.error'

import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'
// import { SUCCESS_MSG } from '@src/utils/success'

export class GetBonusDetailService extends ServiceBase {
  async run () {
    const { bonusId, userId } = this.args
    const include = []
    try {
      if (userId) {
        include.push({
          model: db.UserBonus,
          where: { userId, bonusId },
          required: false
        })
      }
      const bonusDetails = await db.Bonus.findOne({
        where: { id: bonusId },
        include: include
      })
      if (!bonusDetails) throw new AppError(Errors.BONUS_NOT_FOUND)

      return { bonusDetails }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
