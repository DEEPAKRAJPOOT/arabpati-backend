import { Op } from 'sequelize'
import db from '@src/db/models'
import { getAll } from '../helper/crud'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'

export class GetGlobalSettingsService extends ServiceBase {
  static async run () {
    try {
      const settings = await getAll({
        model: db.GlobalSetting,
        data: { key: { [Op.in]: ['SITE_INFORMATION', 'BANNER'] } },
        order: [['key', 'ASC']]
      })

      return { settings, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
