
import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import { dayjs } from '@src/libs/dayjs'
import ServiceBase from '@src/libs/serviceBase'
import { BONUS_TYPE, USER_BONUS_STATUS_VALUES } from '@src/utils/constants/bonus.constants'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    user: { type: 'object' },
    transaction: { type: 'object' }
  },
  required: ['transaction', 'user']
})

export class AddReferralBonusService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const { transaction, user } = this.args
    try {
      const bonus = await db.Bonus.findOne({
        where: { bonusType: BONUS_TYPE.JOINING },
        // attributes: ['id', 'status']
      })
      if (!bonus) return
      const userBonusExists = await db.UserBonus.create({
        userId: user.userId,
        bonusId: bonus.id,
        bonusAmount: bonus.bonusAmount,
        wageredAmount: 0,
        wagerRequirement: bonus.bonusAmount * (bonus.wagerMultiplier || 1),
        bonusStatus: USER_BONUS_STATUS_VALUES.PENDING,
        awardedAt: dayjs(),
        expiryDate: dayjs().add(bonus.daysToClear, 'day')
      }, { transaction })

      const wallet = await db.Wallet.findOne({
        where: { ownerId: user.userId },
        include: {
          model: db.Currency,
          where: { code: 'USD' },
          attributes: ['code', 'currencyId'],
          required: true
        },
        transaction
      })

      wallet.nonCashAmount = bonus.bonusAmount
      await wallet.save({ transaction })

      return { success: true, userBonusExists }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
