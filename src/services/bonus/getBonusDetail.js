import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"

import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    bonusId: { type: 'string' },
    language: { type: 'string' },
    ipAddress: { type: 'string' },
    userId: { type: ['number', 'null'] }
  },
  required: ['bonusId']
})

export class GetBonusDetailService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const { bonusId, userId } = this.args
    let include = []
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
