import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"

import { USER_BONUS_STATUS_VALUES } from '@src/utils/constants/bonus.constants'
import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'number' },
    userBonusId: { type: 'string' }
  },
  required: ['userId', 'userBonusId']
})

export class CancelBonusService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const { userId, userBonusId } = this.args
    const transaction = this.context.sequelizeTransaction

    try {
      const userBonusExists = await db.UserBonus.findOne({
        where: { userId, id: userBonusId },
        include: { model: db.Bonus, as: 'bonus', attributes: ['id', 'promotionTitle'] },
      })

      if (!userBonusExists) throw new AppError(Errors.BONUS_NOT_FOUND)

      await userBonusExists.set({ bonusStatus: USER_BONUS_STATUS_VALUES.FORFEITED }).save({ transaction })

      return { success: true, message: SUCCESS_MSG.CANCEL_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
