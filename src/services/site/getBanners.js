import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'

const schema = {
  type: 'object',
  properties: {
    key: { type: 'string' }
  }
}

const constraints = ajv.compile(schema)

export class GetBannersService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    const { key } = this.args
    try {
      let query
      if (key) query = { bannerType: key }
      const banners = await db.Banner.findAndCountAll({
        where: query
      })

      return { banners }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
