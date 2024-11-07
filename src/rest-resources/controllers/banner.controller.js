import { sendResponse } from "@src/helpers/response.helpers"
import { GetPromotionsService, GetBannersService } from "@src/services/banner"

export default class BannerController {
  static async getPromotions (req, res, next) {
    try {
      const { result, successful, errors } = await GetPromotionsService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getBanners (req, res, next) {
    try {
      const { result, successful, errors } = await GetBannersService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
