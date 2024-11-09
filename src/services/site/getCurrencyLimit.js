import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'

export class GetCurrencyLimit extends ServiceBase {
  static async run () {
    try {
      const currencyLimits = await db.GlobalSetting.findAll({
        where: {
          key: {
            [db.Sequelize.Op.in]: ['WITHDRAW_LIMIT', 'DEPOSIT_LIMIT']
          }
        },
        attributes: ['key', 'value']
      })

      return { currencyLimits, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
