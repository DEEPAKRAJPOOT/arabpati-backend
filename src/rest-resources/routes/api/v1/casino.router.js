import express from 'express'
import { CasinoController } from '@src/rest-resources/controllers/casino.controller'
import { isUserAuthenticated } from '@src/rest-resources/middlewares/isUserAuthenticated'
import { GsoftCasinoController } from '@src/rest-resources/controllers/casino.controller'

const args = { mergeParams: true }
const casinoRouter = express.Router(args)

casinoRouter.route('/game-category').get(CasinoController.getGameCategory)
casinoRouter.route('/game-provider').get(CasinoController.getGameProvider)
casinoRouter.route('/games').get(CasinoController.getCasinoGames) // according to sub category
casinoRouter.route('/all-games').get(CasinoController.getAllGames)
casinoRouter.route('/favorite')
  .get(isUserAuthenticated, CasinoController.getFavoriteGame)
  .post(isUserAuthenticated, CasinoController.addFavoriteGame)
  .delete(isUserAuthenticated, CasinoController.removeFavoriteGame)
casinoRouter.route('/transactions').get(isUserAuthenticated, CasinoController.getCasinoTransactions)
casinoRouter.route('/play-game').get(isUserAuthenticated, GsoftCasinoController.startGame) // according to specific sub category


casinoRouter.route('/sub-category-games').get(CasinoController.getSubCategoryGames) // according to specific sub category


export { casinoRouter }
