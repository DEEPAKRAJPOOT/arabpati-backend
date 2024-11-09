import { userId, userIP } from '@src/utils/common'
import {
  GetGameCategoryService, GetCasinoGamesService, GetGameProvidersService,
  AddFavoriteGameService, RemoveFavoriteGameService, GetFavoriteGamesService, GetCasinoTransactionService, GetAllGamesService,
  PragmaticGameUrlService, GetSubCategoryGameService, GetLeaderBoardDetails,
} from '@src/services/casino'
import db from '@src/db/models'
import { EVOLUTION, PRAGMATIC_PLAY } from '@src/utils/constant'
import { sendGSoftResponse, sendResponse } from '@src/helpers/response.helpers'
import GetAccountService from '@src/services/callback/gsoft/getAccount.service'
import GetBalanceService from '@src/services/callback/gsoft/getBalance.service'
import { GSOFT_CALLBACK_METHODS } from '@src/utils/constants/casino.constants'
import PlaceBetService from '@src/services/callback/gsoft/bet.service'
import ResultService from '@src/services/callback/gsoft/win.service'
import StartGameService from '@src/services/callback/gsoft/startGame.service'
import RollbackService from '@src/services/callback/gsoft/rollback.service'
import WagerAndResultService from '@src/services/callback/gsoft/wagerAndResult.service'

export class CasinoController {
  static async getGameCategory(req, res, next) {
    try {
      const { result, successful, errors } = await GetGameCategoryService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getCasinoGames(req, res, next) {
    try {
      console.log("getCasinoGamesgetCasinoGamesgetCasinoGamesgetCasinoGames")
      const { result, successful, errors } = await GetCasinoGamesService.execute({ ...req.query, ...req.body, userId: userId(req), ipAddress: userIP(req) })
      console.log("getCasinoGamesgetCasinoGamesgetCasinoGamesgetCasinoGames==============")
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getSubCategoryGames(req, res, next) {
    try {
      const { result, successful, errors } = await GetSubCategoryGameService.execute({ ...req.query, ...req.body, userId: userId(req), ipAddress: userIP(req) })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getGameProvider(req, res, next) {
    try {
      const { result, successful, errors } = await GetGameProvidersService.execute({ ...req.query, ...req.body, userId: userId(req) })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async addFavoriteGame(req, res, next) {
    try {
      const { result, successful, errors } = await AddFavoriteGameService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async removeFavoriteGame(req, res, next) {
    try {
      const { result, successful, errors } = await RemoveFavoriteGameService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getFavoriteGame(req, res, next) {
    try {
      const { result, successful, errors } = await GetFavoriteGamesService.execute({ ...req.body, ...req.query, })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getCasinoTransactions(req, res, next) {
    try {
      const { result, successful, errors } = await GetCasinoTransactionService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getAllGames(req, res, next) {
    try {
      const { result, successful, errors } = await GetAllGamesService.execute({ ...req.query, ...req.body, userId: userId(req), ipAddress: userIP(req) })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  // pragmatic play services
  static async getGameLaunch(req, res, next) {
    const gameId = req.query.gameId
    const gameDetails = await db.CasinoGame.findOne({
      where: { id: gameId },
      attributes: ['isActive', 'casinoGameId'],
      include: [
        {
          model: db.CasinoProvider,
          attributes: ['isActive'],
          include: [
            {
              model: db.CasinoAggregator,
              attributes: ['isActive', 'name']
            }
          ]
        },
        {
          model: db.CasinoCategory,
          attributes: ['isActive']
        }
      ]
    })
    if (!gameDetails?.CasinoCategory.isActive || !gameDetails.isActive || !gameDetails?.CasinoProvider.isActive) {
      return next(
        {
          name: 'GameNotAcive',
          statusCode: 400,
          isOperational: true,
          description: 'Game is not active',
          errorCode: 3119
        }
      )
    }

    if (gameDetails?.CasinoProvider?.CasinoAggregator?.name === PRAGMATIC_PLAY.GAME_PROVIDER) {
      try {
        const { result, successful, errors } = await PragmaticGameUrlService.execute({ ...req.query, gameId: gameDetails.casinoGameId })
        sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
      } catch (error) {
        next(error)
      }
    }
  }

  static async getLeaderBoardDetails(req, res, next) {
    try {
      const { result, successful, errors } = await GetLeaderBoardDetails.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}


export class GsoftCasinoController {
  static async startGame(req, res, next) {
    try {
      const { result, successful, errors } = await StartGameService.execute({ ...req.query, ...req.body })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async casinoCallback(req, res, next) {
    try {
      if (req.query.request === GSOFT_CALLBACK_METHODS.GET_ACCOUNT) {
        const { result, successful, errors } = await GetAccountService.execute(req.query)
        sendGSoftResponse({ req, res, next }, { result, successful, serviceErrors: errors })
      }
      if (req.query.request === GSOFT_CALLBACK_METHODS.GET_BALANCE) {
        const { result, successful, errors } = await GetBalanceService.execute(req.query)
        sendGSoftResponse({ req, res, next }, { result, successful, serviceErrors: errors })
      }
      if (req.query.request === GSOFT_CALLBACK_METHODS.WAGER) {
        const { result, successful, errors } = await PlaceBetService.execute(req.query)
        sendGSoftResponse({ req, res, next }, { result, successful, serviceErrors: errors })
      }
      if (req.query.request === GSOFT_CALLBACK_METHODS.RESULT) {
        const { result, successful, errors } = await ResultService.execute(req.query)
        sendGSoftResponse({ req, res, next }, { result, successful, serviceErrors: errors })
      }
      if (req.query.request === GSOFT_CALLBACK_METHODS.ROLLBACK) {
        const { result, successful, errors } = await RollbackService.execute(req.query)
        sendGSoftResponse({ req, res, next }, { result, successful, serviceErrors: errors })
      }
      if (req.query.request === GSOFT_CALLBACK_METHODS.WAGERANDRESULT) {
        const { result, successful, errors } = await WagerAndResultService.execute(req.query)
        sendGSoftResponse({ req, res, next }, { result, successful, serviceErrors: errors })
      }
    } catch (error) {
      next(error)
    }
  }
}