import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'

export class GetBannersService extends ServiceBase {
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
