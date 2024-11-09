import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { pageValidation } from '@src/utils/common'
import { SUCCESS_MSG } from '@src/utils/success'

const schema = {
  type: 'object',
  properties: {
    limit: { type: ['string', 'null'] },
    pageNo: { type: ['string', 'null'] },
    category: { type: ['string', 'null']}
  }
}

const constraints = ajv.compile(schema)

export class GetPromotionsService extends ServiceBase{
  get constraints () {
    return constraints
  }

  static async run () {
    const { limit, pageNo, category } = this.args

    try {
      const  { page, size } = pageValidation(pageNo, limit)
      let query

      if(category) query = { category }

      const promotions = await db.Promotions.findAndCountAll({
        where: query || {},
        limit: size,
        offset: ((page - 1) * size),
        order: [['createdAt', 'DESC']]
      })

      return { promotions, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
