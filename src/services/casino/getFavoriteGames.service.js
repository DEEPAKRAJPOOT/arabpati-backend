import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'
import { filterByGameName, pageValidation } from '@src/utils/common' // getLocation,

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'number' },
    limit: { type: ['string', 'null'] },
    pageNo: { type: ['string', 'null'] },
    search: { type: ['string', 'null'] }
  },
  required: ['userId']
})

export class GetFavoriteGamesService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const { id, limit, pageNo, search, userId } = this.args
    console.log(this.args)
    try {
      const { page, size } = pageValidation(pageNo, limit)

      let searchByName, query
      if (search) searchByName = filterByGameName(query, search)

      const favoriteGames = await db.CasinoFavoriteGame.findAndCountAll({
        where: { userId },
        order: [['createdAt', 'DESC']],
        limit: size,
        offset: ((page - 1) * size),
        include: [
          {
            model: db.CasinoGame,
            as: 'CasinoGames',
            where: { ...searchByName, isActive: true },
            required: true,
            include: [
              {
                model: db.CasinoCategory,
                where: { isActive: true },
                attributes: ['name'],
                required: true
              },
              {
                model: db.CasinoProvider,
                as: 'CasinoProvider',
                where: { isActive: true },
                attributes: ['name'],
                required: true
              }
            ],
            attributes: ['id', 'isActive', 'name', 'thumbnailUrl', 'casinoProviderId', 'returnToPlayer', 'demo', 'devices',
              [db.Sequelize.literal('true'), 'isFavorite'],
            ]
          }
        ]
      })

      if (!favoriteGames) throw new AppError(Errors.FAVORITE_GAMES_NOT_FOUND)

      return { favoriteGames }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
