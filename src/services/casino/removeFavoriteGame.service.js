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

export class RemoveFavoriteGameService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const { casinoGameId, userId } = this.args

    try {
      const checkFavoriteGameExists = await db.CasinoFavoriteGame.findOne({
        where: { casinoGameId, userId },
        attributes: ['id']
      })
      if (!checkFavoriteGameExists) throw new AppError(Errors.FAVORITE_GAME_NOT_FOUND)

      await db.CasinoFavoriteGame.destroy({ where: { casinoGameId, userId } })
      return { success: true }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
