import express from 'express'
import BannerController from '@src/rest-resources/controllers/banner.controller'
import contextMiddleware from '@src/rest-resources/middlewares/context.middleware'

const args = { mergeParams: true }
const bannerRouter = express.Router(args)

bannerRouter.route('/get-promotions').get(contextMiddleware(false), BannerController.getPromotions)
bannerRouter.route('/').get(contextMiddleware(false), BannerController.getBanners)

export { bannerRouter }
