import { Errors } from '@src/errors/errorCodes'
import { AppError } from '@src/errors/app.error'
import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'

export class RemoveFavoriteGameService extends ServiceBase {
  async run () {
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
