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
      if (!checkFavoriteGameExists) return this.addError('FavoriteGameNotFoundErrorType')

      await db.CasinoFavoriteGame.destroy({ where: { casinoGameId, userId } })
      return { success: true }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
