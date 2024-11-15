import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'
import { pageValidation } from '@src/utils/common'

export class GetBannersService extends ServiceBase {
  async run () {
    const { limit, pageNo, bannerType } = this.args

    try {
      const { page, size } = pageValidation(pageNo, limit)
      let query

      if (bannerType) query = { bannerType }

      const banners = await db.Banner.findAndCountAll({
        where: query || {},
        attributes: { exclude: ['createdAt', 'updatedAt'] },
        limit: size,
        offset: ((page - 1) * size),
        order: [['order', 'DESC'], ['createdAt', 'DESC']]
      })

      return { banners }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
