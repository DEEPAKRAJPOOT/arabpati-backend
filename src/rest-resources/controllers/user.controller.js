
import { CancelFreeSpinService } from '../../services/casino'
import { getPrimaryCurrencyAmount, updateUser, validateFile, getLoginToken } from '@src/utils/common'
import {
  SetDisableUntilService, SetDailyLimitService, SetLossLimitService, SetDepositLimitService,
  SetTimeLimitService, GetLimitTableService
} from '@src/services/settings'
import {
  GetUserDetailsService, UpdateUserService, GetWithdrawRequestsService, UserSignUpService, ForgetPasswordService,
  GetUserTransactionsService, UploadProfileImageService, UploadImagesService,
  RemoveProfileImageService, RefreshEmailTokenService, VerifyEmailService, VerifyForgetPasswordService, UpdateUserCurrencyService,
  InsertUniqueUserKeyService, GetLoyaltyDetailsService, CheckUniqueEmailUsername, GetWalletAmountService, GetSportsBettingTransactionService,
  UserSocialSignUpService, UpdateSelfExclusionService, ChangePasswordService, UpdateGhostMode
} from '@src/services/user'
import { OK } from '@src/utils/constant'
import config from '@src/configs/app.config'
import socketServer from '@src/libs/socketServer'
import { LoginErrorType } from '@src/libs/errorTypes'
import { sendResponse } from '@src/helpers/response.helpers'
import { GetCurrentWinnerService } from '@src/services/reports'
import { updateEntity } from '@src/services/helper/crud'
import db from '@src/db/models'
import { GetAuthTokenService } from '@src/services/user/getAuthToken.service'
import { SetDefaultWalletService } from '@src/services/user/setDefaultWallet.service'

export default class UserController {
  // =========================== tg-casino ================================//
  static async getAuthToken(req, res, next) {
    try {
      const { result, successful, errors } = await GetAuthTokenService.execute({ ...req.query, ...req.body })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getUserDetails(req, res, next) {
    try {
      const { result, successful, errors } = await GetUserDetailsService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async setDefaultWallet(req, res, next) {
    try {
      const { result, successful, errors } = await SetDefaultWalletService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async updateUserDetails(req, res, next) {
    try {
      const { result, successful, errors } = await UpdateUserService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }


  // =========================== tg-casino ================================//





  static async checkEmailUsername(req, res, next) {
    try {
      const { result, successful, errors } = await CheckUniqueEmailUsername.execute({ ...req.query, ...req.body })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async userLogin(req, res, next) {
    req.next = next

  }

  static async userLogout(req, res, next) {
    await socketServer.redisClient.del(`user:${req.body.uniqueId}`)

    await updateEntity({ model: db.User, data: { other: { ...req.body.user.other, newSession: false }, loggedIn: 0 }, values: { userId: req.body.id } })
    const primaryAmount = await getPrimaryCurrencyAmount({ currencyCode: req.body.user.currencyCode, amount: req.body.user.userWallet?.amount })
    req.body.user.balanceEUR = primaryAmount.amount
    // req.body.user.domain = req.body.origin.split('://')[1]
    req.body.user.ipAddress = req.body.ipAddress
    sendResponse({ req, res, next }, { result: { success: true }, successful: true, serviceErrors: {} })
  }

  static async userSignUp(req, res, next) {
    try {
      const { result, successful, errors } = await UserSignUpService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  // static async socialSignUp (req, res, next) {
  //   try {
  //     const { result, successful, errors } = await UserSocialSignUpService.execute(req.body)
  //     if (!successful) {
  //       sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
  //     }
  //     req.next = next
  //     await getLoginToken(req, res, next)
  //   } catch (error) {
  //     next(error)
  //   }
  // }



  static async uploadImage(req, res, next) {
    try {
      const { result, successful, errors } = await UploadImagesService.execute({ ...req.body, file: req.file })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async uploadProfileImage(req, res, next) {
    const fileCheckResponse = validateFile(res, req.file)

    if (fileCheckResponse !== OK) {
      return res.status(400).json({ errCode: 'BadRequest', message: fileCheckResponse })
    }

    try {
      const { result, successful, errors } = await UploadProfileImageService.execute({ ...req.body, profileImage: req.file })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async removeProfileImage(req, res, next) {
    try {
      const { result, successful, errors } = await RemoveProfileImageService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getWithdrawRequests(req, res, next) {
    try {
      const { result, successful, errors } = await GetWithdrawRequestsService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async cancelWithdrawRequest(req, res, next) {
    try {
      const { result, successful, errors } = await CancelWithdrawRequestService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      await req.transaction.rollback()
      next(error)
    }
  }

  static async getUserTransactions(req, res, next) {
    try {
      const { result, successful, errors } = await GetUserTransactionsService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async setDisableUntil(req, res, next) {
    try {
      const { result, successful, errors } = await SetDisableUntilService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async setDailyLimit(req, res, next) {
    try {
      const { result, successful, errors } = await SetDailyLimitService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async setLossLimit(req, res, next) {
    try {
      const { result, successful, errors } = await SetLossLimitService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async setDepositLimit(req, res, next) {
    try {
      const { result, successful, errors } = await SetDepositLimitService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getLimitTable(req, res, next) {
    try {
      const { result, successful, errors } = await GetLimitTableService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async setTimeLimit(req, res, next) {
    try {
      const { result, successful, errors } = await SetTimeLimitService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async verifyEmail(req, res, next) {
    try {
      const { result, successful, errors } = await VerifyEmailService.execute(req.query, req.context)
      if (successful && result.link) return res.redirect(result.link)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async changePassword(req, res, next) {
    try {
      const { result, successful, errors } = await ChangePasswordService.execute(req.body, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async refreshEmailToken(req, res, next) {
    try {
      const { result, successful, errors } = await RefreshEmailTokenService.execute({ ...req.body, ...req.query }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async forgetPassword(req, res, next) {
    try {
      const { result, successful, errors } = await ForgetPasswordService.execute({ ...req.body, ...req.query, origin: req.headers?.origin }, req.context)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async verifyForgetPassword(req, res, next) {
    try {
      const { result, successful, errors } = await VerifyForgetPasswordService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getLoyaltyDetails(req, res, next) {
    try {
      const { result, successful, errors } = await GetLoyaltyDetailsService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getCurrentWinners(req, res, next) {
    try {
      const { result, successful, errors } = await GetCurrentWinnerService.execute({ ...req.body, ...req.query })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async cancelFreespins(req, res, next) {
    try {
      const { result, successful, errors } = await CancelFreeSpinService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async walletAmount(req, res, next) {
    try {
      const { result, successful, errors } = await GetWalletAmountService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async updateCurrencyCode(req, res, next) {
    try {
      const { result, successful, errors } = await UpdateUserCurrencyService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async updateSelfExclusion(req, res, next) {
    try {
      const { result, successful, errors } = await UpdateSelfExclusionService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async updateGhostMode(req, res, next) {
    try {
      const { result, successful, errors } = await UpdateGhostMode.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }
}
