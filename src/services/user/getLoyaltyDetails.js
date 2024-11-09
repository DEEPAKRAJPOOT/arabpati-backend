import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'
import { getLevelDetails } from '@src/utils/common'

const schema = {
  type: 'object',
  properties: {
    user: { type: 'object' }
  },
  required: ['user']
}

const constraints = ajv.compile(schema)

export class GetLoyaltyDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    const { user } = this.args

    try {
      const loyalty = (await db.GlobalSetting.findOne({
        attributes: ['value'],
        where: { key: 'LOYALTY_LEVEL' },
        raw: true
      })).value

      const currency = (await db.Currency.findOne({
        attributes: ['loyaltyPoint'],
        where: { code: user.currencyCode }
      })).loyaltyPoint

      const loyaltyDetails = {
        currentPoint: user.loyaltyPoints
      }

      loyaltyDetails.pointPerUnit = currency

      const { startPoint, endPoint, maxLevel, level } = getLevelDetails({ loyaltyLevels: loyalty, currentPoint: loyaltyDetails.currentPoint })

      if (isNaN(level) || level === undefined || level === null) {
        loyaltyDetails.level = user.level
      } else {
        loyaltyDetails.level = level
        if (user.level !== level) await user.set({ level }).save()
      }

      loyaltyDetails.startPoint = startPoint
      loyaltyDetails.endPoint = endPoint
      loyaltyDetails.maxLevel = maxLevel

      return { loyaltyDetails, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
