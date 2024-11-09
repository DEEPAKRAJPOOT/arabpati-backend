import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'

export class GetCmsInfoService extends ServiceBase {
  static async run () {
    try {
      const cmsDetails = await db.CmsPage.findAll({
        where: { isActive: true },
        attributes: ['cmsPageId', 'title', 'slug']

      })

      return { cmsDetails, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
