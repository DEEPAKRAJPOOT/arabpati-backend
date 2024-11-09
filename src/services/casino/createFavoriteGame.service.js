import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    casinoGameId: { type: 'number' },
    userId: { type: 'number' }
  },
  required: ['casinoGameId', 'userId']
})

export class AddFavoriteGameService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const { casinoGameId, userId } = this.args
    try {
      const casinoGame = await db.CasinoGame.findOne({
        where: { id: casinoGameId }
      })
      if (!casinoGame) throw new AppError(Errors.GAME_NOT_FOUND)

      const casinoFavGame = await db.CasinoFavoriteGame.findOne({
        where: { casinoGameId, userId },
        attributes: ['id']
      })
      if (casinoFavGame) throw new AppError(Errors.FAVORITE_GAME_EXISTS)

      const favoriteGame = await db.CasinoFavoriteGame.create({ userId: userId, casinoGameId })

      return favoriteGame
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
