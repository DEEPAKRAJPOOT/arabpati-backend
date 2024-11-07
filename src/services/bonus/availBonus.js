import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { TRANSACTION_TYPE } from '@src/utils/constant'
import { BONUS_TYPE, BONUS_STATUS, USER_BONUS_STATUS_VALUES } from '@src/utils/constants/bonus.constants'
import { SUCCESS_MSG } from '@src/utils/success'
import { Op, Sequelize } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'number' },
    bonusId: { type: 'string' }
  },
  required: ['userId', 'bonusId']
})

export class AvailBonusService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const { userId, bonusId } = this.args
    const transaction = this.context.sequelizeTransaction

    try {
      const bonusExists = await db.Bonus.findOne({
        where: { id: bonusId, status: BONUS_STATUS.ACTIVE },
        attributes: ['id', 'daysToClear']
      })
      if (!bonusExists) return this.addError('BonusNotFoundErrorType')

      const userBonus = await db.UserBonus.findOne({
        where: { userId, bonusId, bonusStatus: { [Op.in]: ['active', 'completed'] } },
        attributes: ['id'],
        transaction
      })
      if (userBonus) return this.addError('BonusActiveErrorType')

      const activeBonus = await db.UserBonus.findOne({
        where: {
          userId, bonusStatus: { [Op.in]: ['active', 'completed'] }
        },
        attributes: ['id'],
        transaction
      })
      if (activeBonus) return this.addError('UserBonusErrorType')
      const expiryDate = new Date()
      expiryDate.setDate(expiryDate.getDate() + bonusExists.daysToClear)
      const createBonus = await db.UserBonus.create({
        bonusId: bonusExists.id,
        userId,
        status: USER_BONUS_STATUS_VALUES.ACTIVE,
        awardedAt: new Date(),
        expiryDate: expiryDate,
        wagerRequirement: 0,
        bonusAmount: 0
      }, { transaction })

      return { createBonus }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
