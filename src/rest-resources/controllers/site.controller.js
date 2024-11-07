import { GetCmsPageService, GetCmsInfoService } from '@src/services/cms'
import { GetAllCountriesService } from '@src/services/country'
import {
  SiteDetailService, GetRegistrationFieldService, GetLoyaltyLevelService, GetLanguageService, GetReviewsService,
  GetCurrencyService, GetBannersService, GetCurrencyLimit
} from '@src/services/site'
import { GetGlobalSettingsService } from '@src/services/settings'
import { sendResponse } from '@src/helpers/response.helpers'
import { userId } from '@src/utils/common'
import { SendPromotionsService } from '@src/services/settings/sendPromotions.service'

export default class SiteController {
  static async getSiteDetail (req, res, next) {
    try {
      const { result, successful, errors } = await SiteDetailService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async sendPromotion (req, res, next) {
    try {
      const { result, successful, errors } = await SendPromotionsService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  // static async getAllCountry (req, res, next) {
  //   try {
  //     const { result, successful, errors } = await GetAllCountriesService.execute()
  //     sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
  //   } catch (error) {
  //     next(error)
  //   }
  // }

  // static async getLoyaltyLevel (req, res, next) {
  //   try {
  //     const { result, successful, errors } = await GetLoyaltyLevelService.execute(req.body)
  //     sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
  //   } catch (error) {
  //     next(error)
  //   }
  // }

  static async getCmsPage (req, res, next) {
    try {
      const { result, successful, errors } = await GetCmsPageService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getCmsInfo (req, res, next) {
    try {
      const { result, successful, errors } = await GetCmsInfoService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getLanguages (req, res, next) {
    try {
      const { result, successful, errors } = await GetLanguageService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getCurrency (req, res, next) {
    try {
      const { result, successful, errors } = await GetCurrencyService.execute(req.query)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getReviews (req, res, next) {
    try {
      const { result, successful, errors } = await GetReviewsService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  // static async getLanguageSupportKeys (req, res, next) {
  //   try {
  //     const { result, successful, errors } = await GetLanguageSupportService.execute({ ...req.query, ...req.body, userId: userId(req) })
  //     sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
  //   } catch (error) {
  //     next(error)
  //   }
  // }

  // static async getSettings (req, res, next) {
  //   try {
  //     const { result, successful, errors } = await GetGlobalSettingsService.execute(req.body)
  //     sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
  //   } catch (error) {
  //     next(error)
  //   }
  // }

  static async getBanners (req, res, next) {
    try {
      const { result, successful, errors } = await GetBannersService.execute(req.query)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
