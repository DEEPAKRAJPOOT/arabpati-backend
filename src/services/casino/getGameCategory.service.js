import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'

export class GetGameCategoryService extends ServiceBase {
  async run() {
    try {

      const casinoCategories = await db.CasinoCategory.findAndCountAll({
        where:  { isActive: true },
        order: [['id']],
        attributes: { exclude: ['createdAt', 'updatedAt'] }
      })

      return { casinoCategories }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
