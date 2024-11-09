import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import { Op, Sequelize } from 'sequelize'

import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'
import { filterByGameSubCategory, getLocation, pageValidation } from '@src/utils/common'

const schema = {
  type: 'object',
  properties: {
    limit: { type: ['string', 'null'] },
    pageNo: { type: ['string', 'null'] },
    category: { type: ['string', 'null'] },
    rating: {
      type: ['string', 'null']
    },
    provider: { type: ['string', 'null'] },
    search: { type: ['string', 'null'] },
    isFeatured: { type: ['string', 'null'] },
    userId: { type: ['number', 'null'] },
    deviceType: { type: 'string' },
    ipAddress: {
      type: 'string'
    }
  }
}

const constraints = ajv.compile(schema)

export class GetAllGamesService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    let { limit, pageNo, rating, category, provider, search, userId, deviceType, ipAddress, isFeatured } = this.args

    try {
      let query = { isActive: true }
      const { page, size } = pageValidation(pageNo, limit)

      let providerQuery

      if (search) query = filterByGameSubCategory(query, search)
      if (category) {
        query.casinoCategoryId = category
        // if (typeof (category) !== 'object') category = JSON.parse(category)
      }
      if (provider) {
        query.casinoProviderId = provider
        // if (typeof (provider) !== 'object') provider = JSON.parse(provider)
        // if (provider.length) providerQuery = { name: { [Op.in]: provider } }
      }
      if (rating) {
        if (typeof (rating) !== 'object') rating = JSON.parse(rating)
      }
      if (deviceType) query = { devices: { [Op.contains]: [deviceType] } }
      if (isFeatured) query = { ...query, isFeatured: JSON.parse(isFeatured) }

      const restricted = await getLocation(ipAddress)
      if (!restricted) throw new AppError(Errors.COUNTRY_NOT_FOUND)

      let include = [
        {
          model: db.CasinoProvider,
          where: { isActive: true, ...providerQuery },
          as: 'CasinoProvider',
          required: true,
          attributes: ['name']
        },
        {
          model: db.CasinoCategory,
          where: { isActive: true, },
          required: true,
          attributes: ['name']
        }
      ]

      let casinoGameAttribute = ['id', 'orderId', 'casinoGameId', 'createdAt', 'name', 'casinoProviderId', 'devices', 'thumbnailUrl', 'returnToPlayer', 'demo', 'isFeatured', 'moreDetails']
      if (userId) {
        include = [...include, {
          model: db.CasinoFavoriteGame,
          where: { userId },
          attributes: [],
          required: false
        }]
        casinoGameAttribute = [...casinoGameAttribute, [db.sequelize.literal('"CasinoFavoriteGame"."id" IS NOT NULL'), 'isFavorite']]
      }


      const categoryGames = await db.CasinoGame.findAndCountAll({
        where: { ...query },
        order: [['isFeatured', 'DESC'], ['orderId', 'ASC']],
        include,
        limit: size,
        offset: ((page - 1) * size),
        attributes: casinoGameAttribute,
      })

      if (!categoryGames) {
        throw new AppError(Errors.GAME_NOT_FOUND)
      }
      return { categoryGames, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
