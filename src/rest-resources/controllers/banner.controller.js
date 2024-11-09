import { sendResponse } from "@src/helpers/response.helpers"
import { GetPromotionsService, GetBannersService } from "@src/services/banner"

export default class BannerController {
  static async getPromotions (req, res, next) {
    try {
      const data = await GetPromotionsService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, data)
    } catch (error) {
      next(error)
    }
  }

  static async getBanners (req, res, next) {
    try {
      const data = await GetBannersService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, data)
    } catch (error) {
      next(error)
    }
  }
}
