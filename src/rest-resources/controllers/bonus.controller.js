import { userId } from '@src/utils/common'
import {
  AvailBonusService, GetAllBonusService, GetBonusDetailService, GetUserBonusService, CancelBonusService,
  ActivateBonusService, GetCashbackBalanceService, GetCashbackBonusService
} from '@src/services/bonus'
import { sendResponse } from '@src/helpers/response.helpers'

export default class BonusController {
  static async getAllBonus (req, res, next) {
    try {
      const data = await GetAllBonusService.execute({ ...req.body, ...req.query, userId: userId(req) })
      sendResponse({ req, res, next }, data)
    } catch (error) {
      next(error)
    }
  }

  static async getBonusDetail (req, res, next) {
    try {
      const data = await GetBonusDetailService.execute({ ...req.body, ...req.query, userId: userId(req) })
      sendResponse({ req, res, next }, data)
    } catch (error) {
      next(error)
    }
  }

  static async availBonus (req, res, next) {
    try {
      const data = await AvailBonusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, data)
    } catch (error) {
      next(error)
    }
  }

  static async activateBonus (req, res, next) {
    try {
      const data = await ActivateBonusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, data)
    } catch (error) {
      next(error)
    }
  }

  static async getUserBonus (req, res, next) {
    try {
      const data = await GetUserBonusService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, data)
    } catch (error) {
      next(error)
    }
  }

  static async cancelBonus (req, res, next) {
    try {
      const data = await CancelBonusService.execute(req.body, req.context)
      sendResponse({ req, res, next }, data)
    } catch (error) {
      next(error)
    }
  }

  // static async getCashback (req, res, next) {
  //   try {
  //     const data = await GetCashbackBalanceService.execute(req.body)
  //     sendResponse({ req, res, next }, data)
  //   } catch (error) {
  //     next(error)
  //   }
  // }

  // static async getCashbackBonus (req, res, next) {
  //   try {
  //     const data = await GetCashbackBonusService.execute({ ...req.body, userId: userId(req) })
  //     sendResponse({ req, res, next }, data)
  //   } catch (error) {
  //     next(error)
  //   }
  // }
}
