import express from 'express'
import { CasinoController, GsoftCasinoController } from '@src/rest-resources/controllers/casino.controller'
import { isUserAuthenticated } from '@src/rest-resources/middlewares/isUserAuthenticated'
import requestValidationMiddleware from '@src/rest-resources/middlewares/requestValidation.middleware'
import { getCasinoGamesSchema } from '@src/json-schemas/casino/getCasinoGames.schema'
import { getAllGamesSchema } from '@src/json-schemas/casino/getAllGames.schema'
import { getFavoriteGameSchema } from '@src/json-schemas/casino/getFavoriteGame.schema'
import { addFavoriteGameSchema } from '@src/json-schemas/casino/addFavoriteGame.schema'
import { removeFavoriteGameSchema } from '@src/json-schemas/casino/removeFavoriteGame.schema'
import { getSubCategoryGamesSchema } from '@src/json-schemas/casino/getSubCategoryGames.schema'
import { getCasinoTransactionsSchema } from '@src/json-schemas/casino/getCasinoTransactions.schema'

const args = { mergeParams: true }
const casinoRouter = express.Router(args)

casinoRouter.route('/game-category').get(CasinoController.getGameCategory)
casinoRouter.route('/game-provider').get(CasinoController.getGameProvider)
casinoRouter.route('/games').get(requestValidationMiddleware(getCasinoGamesSchema), CasinoController.getCasinoGames) // according to sub category
casinoRouter.route('/all-games').get(requestValidationMiddleware(getAllGamesSchema), CasinoController.getAllGames)
casinoRouter.route('/favorite')
  .get(requestValidationMiddleware(getFavoriteGameSchema), isUserAuthenticated, CasinoController.getFavoriteGame)
  .post(requestValidationMiddleware(addFavoriteGameSchema), isUserAuthenticated, CasinoController.addFavoriteGame)
  .delete(requestValidationMiddleware(removeFavoriteGameSchema), isUserAuthenticated, CasinoController.removeFavoriteGame)
casinoRouter.route('/transactions').get(requestValidationMiddleware(getCasinoTransactionsSchema), isUserAuthenticated, CasinoController.getCasinoTransactions)
casinoRouter.route('/play-game').get(isUserAuthenticated, GsoftCasinoController.startGame) // according to specific sub category
casinoRouter.route('/sub-category-games').get(requestValidationMiddleware(getSubCategoryGamesSchema), CasinoController.getSubCategoryGames) // according to specific sub category

export { casinoRouter }
