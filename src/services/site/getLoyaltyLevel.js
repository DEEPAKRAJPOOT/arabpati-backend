import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'
import { setLoyaltySequence } from '@src/utils/common'

export class GetLoyaltyLevelService extends ServiceBase {
  async run () {
    try {
      const loyaltyLevel = (await db.GlobalSetting.findOne({
        attributes: ['value'],
        where: { key: 'LOYALTY_LEVEL' },
        raw: true
      })).value

      if (!loyaltyLevel) return this.addError('TenantLoyaltyLevelsNotFoundErrorType')

      return { loyaltyLevel: setLoyaltySequence(loyaltyLevel) }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
