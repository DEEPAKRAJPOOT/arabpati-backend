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
      if (!casinoGame) return this.addError('GameNotFoundErrorType')

      const casinoFavGame = await db.CasinoFavoriteGame.findOne({
        where: { casinoGameId, userId },
        attributes: ['id']
      })
      if (casinoFavGame) return this.addError('FavoriteGameExistsErrorType')

      const favoriteGame = await db.CasinoFavoriteGame.create({ userId: userId, casinoGameId })

      return favoriteGame
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
