import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { pageValidation } from '@src/utils/common'
import { BANNER_TYPE } from '@src/utils/constants/public.constants'

const schema = {
  type: 'object',
  properties: {
    limit: { type: 'string', default: 10 },
    pageNo: { type: 'string', default: 1 },
    bannerType: { type: 'string', default: BANNER_TYPE.HOME }
  }
}

const constraints = ajv.compile(schema)

export class GetBannersService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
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
