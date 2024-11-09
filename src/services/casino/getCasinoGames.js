import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import { Op } from 'sequelize'

import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'
import { pageValidation, filterByGameName, getLocation } from '@src/utils/common'

const schema = {
  type: 'object',
  required: ['ipAddress']
}

const constraints = ajv.compile(schema)

export class GetCasinoGamesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    let { limit, pageNo, subCategoryId, search, providerId, deviceType, userId, ipAddress } = this.args
    let query = { isActive: true }
    let include = []
    let searchByName

    try {
      const { page, size } = pageValidation(pageNo, limit)

      if (subCategoryId && subCategoryId !== 'all') query = { ...query, id: subCategoryId }
      // else if (subCategoryId !== 'all') throw new AppError(Errors.SUB_CATEGORY_REQUIRED)
      console.log("=====================")
      if (search) searchByName = filterByGameName(query, search)
      if (providerId) {
        providerId = JSON.parse(providerId)
        query = { ...query, casinoProviderId: { [Op.in]: providerId } }
      }
      if (deviceType) query = { ...query, devices: { [Op.contains]: [deviceType] } }

      // const restricted = await getLocation(ipAddress)
      // if (!restricted) throw new AppError(Errors.COUNTRY_NOT_FOUND)

      // if (restricted.restrictedGames?.length) {
      //   const gamesArray = Array.prototype.concat.apply([], restricted.restrictedGames)
      //   games = { casinoGameId: { [Op.notIn]: gamesArray } }
      // }

      // if (restricted.restrictedProviders?.length) {
      //   providers = { casinoProviderId: { [Op.notIn]: restricted.restrictedProviders } }
      // }

      let casinoGameAttribute = ['id', 'orderId', 'casinoGameId', 'createdAt', 'name', 'casinoProviderId', 'devices', 'thumbnailUrl', 'returnToPlayer', 'demo', 'isFeatured', 'moreDetails' ]
      if (userId) {
        include = [{
          model: db.CasinoFavoriteGame,
          where: { userId },
          attributes: [[db.sequelize.literal('"CasinoFavoriteGame"."id" IS NOT NULL'), 'isFavorite']],
          required: false
        }]
      }

      let casinoGames = await db.CasinoCategory.findAndCountAll({
        where: { ...query },
        order: [['orderId', 'ASC']],
        include: [{
          model: db.CasinoGame,
          as: 'CasinoGames',
          where: { ...searchByName, isActive: true },
          order: [['isFeatured', 'DESC'], ['orderId', 'ASC']],
          include: [
            ...include
          ],
          attributes: casinoGameAttribute,
          limit: size,
          offset: ((page - 1) * size)
        }]
      })

      casinoGames = casinoGames.rows.map( game => {
        game.dataValues.CasinoGames = game.dataValues.CasinoGames.map(casinoGames => {
          if(casinoGames.dataValues.CasinoFavoriteGame) {
          delete casinoGames.dataValues.CasinoFavoriteGame
          casinoGames.dataValues.isFavorite = true
          } else {
            delete casinoGames.dataValues.CasinoFavoriteGame
            casinoGames.dataValues.isFavorite = false
          }
          return casinoGames
        })

        return game
       } )

      if (!casinoGames) {
        throw new AppError(Errors.CATEGORY_GAME_NOT_FOUND)
      }

      if (casinoGames.count && casinoGames.rows.length) casinoGames.gameSubCategoryId = casinoGames.rows[0].gameSubCategoryId

      return { casinoGames, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      console.log(error)
      this.addError('InternalServerErrorType', error)
    }
  }
}
