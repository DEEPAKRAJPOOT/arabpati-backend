import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'

export class GetGameProvidersService extends ServiceBase {

  async run() {
    try {

      const casinoCategories = await db.CasinoGame.findAndCountAll({
        where: { isActive: true },
        attributes: [],
        include: {
          model: db.CasinoProvider,
          as: 'CasinoProvider',
          attributes: ['id', 'name', 'thumbnailUrl'],
          where: { isActive: true },
          required: false
        },
        raw: true,
        nest: true,
        group: [db.sequelize.col('CasinoProvider.id'), db.sequelize.col('CasinoProvider.name'), db.sequelize.col('CasinoProvider.thumbnail_url')]
      })

      if (!casinoCategories) throw new AppError(Errors.CATEGORY_GAME_NOT_FOUND)

      const { count } = casinoCategories
      count.sort((provider1, provider2) => {
        const providerName1 = provider1.name.toUpperCase()
        const providerName2 = provider2.name.toUpperCase()
        if (providerName1 < providerName2) return -1
        if (providerName1 > providerName2) return 1
        return 0
      })

      return { providers: count }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
