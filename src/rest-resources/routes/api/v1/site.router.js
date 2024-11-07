import SiteController from '@src/rest-resources/controllers/site.controller'
import express from 'express'
import { basicAuthentication } from '@src/rest-resources/middlewares/basicAuthentication.middleware'

const args = { mergeParams: true }
const siteRouter = express.Router(args)


siteRouter.route('/banners').get(SiteController.getBanners)
siteRouter.route('/get-currency').get(SiteController.getCurrency)
siteRouter.route('/cms-page').get(SiteController.getCmsPage)
siteRouter.route('/get-cms-info').get(SiteController.getCmsInfo)


siteRouter.route('/send-promotion').post(basicAuthentication, SiteController.sendPromotion)
// siteRouter.route('/get-languages').get(SiteController.getLanguages)

// siteRouter.route('/settings').get(SiteController.getSettings)

// siteRouter.route('/get-loyalty-level').get(SiteController.getLoyaltyLevel)

// siteRouter.route('/site-detail').get(SiteController.getSiteDetail)

// siteRouter.route('/get-all-country').get(SiteController.getAllCountry)

// siteRouter.route('/get-reviews').get(SiteController.getReviews)

// siteRouter.route('/language-support-keys').get(SiteController.getLanguageSupportKeys)

// siteRouter.route('/get-currency-limit').get(SiteController.getCurrencyLimit)

export { siteRouter }
