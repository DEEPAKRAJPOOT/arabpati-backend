import { StatusCodes } from 'http-status-codes'

// common errors for all the backend services

export const CountryBlockedErrorType = {
  name: 'CountryUnavailable',
  statusCode: 600,
  isOperational: true,
  description: 'Service unavailable in Country',
  errorCode: 3000
}

export const RequestInputValidationErrorType = {
  name: 'RequestInputValidationError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Please check the request data',
  errorCode: 3001
}

export const ResponseValidationErrorType = {
  name: 'ResponseInputValidationError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: false,
  description: 'Response validation failed please refer json schema of response',
  errorCode: 3002
}

export const SocketRequestInputValidationErrorType = {
  name: 'SocketRequestInputValidationError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Please check the request data',
  errorCode: 3003
}

export const SocketResponseValidationErrorType = {
  name: 'SocketResponseValidationError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: false,
  description: 'Response validation of socket failed please refer json schema of response',
  errorCode: 3004
}

export const InternalServerErrorType = {
  name: 'InternalServerError',
  statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
  isOperational: true,
  description: 'Internal Server Error',
  errorCode: 3005
}

export const InvalidSocketArgumentErrorType = {
  name: 'InvalidSocketArgumentError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Please provide, proper arguments eventName, [payloadObject], and [callback]',
  errorCode: 3006
}

export const LoginFailureErrorType = {
  name: 'LoginFailed',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Email or Password does not deposit',
  errorCode: 3007
}

export const InvalidCredentialsErrorType = {
  name: 'InvalidCredentials',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Credentials does not match',
  errorCode: 3008
}

export const InvalidTokenErrorType = {
  name: 'InvalidToken',
  httpStatusCode: StatusCodes.UNAUTHORIZED,
  isOperational: true,
  message: "Wrong access token",
  explanation: 'Either access token not passed or it is expired',
  code: 3009
}

export const InvalidSessionErrorType = {
  name: 'InvalidSession',
  statusCode: StatusCodes.UNAUTHORIZED,
  isOperational: true,
  description: 'User session is not valid, please re-login',
  errorCode: 3010
}

export const InvalidAccessErrorType = {
  name: 'InvalidAccess',
  statusCode: StatusCodes.FORBIDDEN,
  isOperational: true,
  description: 'Permission denied',
  errorCode: 3011
}

export const UserNotExistsErrorType = {
  name: 'UserNotExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'User does not exists',
  errorCode: 3012
}

export const InvalidActionErrorType = {
  name: 'InvalidAction',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Invalid action',
  errorCode: 3013
}

export const SessionAlreadyStartedErrorType = {
  name: 'SessionAlreadyStarted',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Session already started',
  errorCode: 3014
}

export const SessionNotStartedErrorType = {
  name: 'SessionNotStarted',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Session not started',
  errorCode: 3015
}

export const SomethingWentWrongErrorType = {
  name: 'SomethingWentWrong',
  statusCode: StatusCodes.FORBIDDEN,
  isOperational: true,
  description: 'Something Went Wrong',
  errorCode: 3016
}

export const LoginTokenRequireErrorType = {
  name: 'LoginTokenRequire',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'OTP required',
  errorCode: 3017
}

export const PlayerAlreadyExistsErrorType = {
  name: 'PlayerAlreadyExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Player already exists',
  errorCode: 3018
}

export const InvalidVerificationTokenErrorType = {
  name: 'InvalidVerificationToken',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Invalid verification token',
  errorCode: 3019
}

export const EmailNotFoundErrorType = {
  name: 'EmailNotFound',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Email not Found',
  errorCode: 3020
}

export const AdminEmailAlreadyExistsErrorType = {
  name: 'AdminAlreadyExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Admin already exists with this email',
  errorCode: 3021
}

export const AffiliatesAlreadyExistsErrorType = {
  name: 'AffiliatesAlreadyExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Affiliates already exists',
  errorCode: 3022
}

export const AffiliatesNotExistsErrorType = {
  name: 'AffiliatesNotExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Affiliates not exists',
  errorCode: 3023
}

export const FileUploadFailedErrorType = {
  name: 'FileUploadFailed',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'File Upload Failed',
  errorCode: 3024
}

export const TenantLoyaltyLevelsNotFoundErrorType = {
  name: 'TenantLoyaltyLevelsNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Tenant Loyalty Levels not found',
  errorCode: 3025
}

export const TransactionNotFoundErrorType = {
  name: 'TransactionNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Transaction not found',
  errorCode: 3026
}

export const WalletNotFoundErrorType = {
  name: 'WalletNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Wallet not found',
  errorCode: 3027
}

export const CountryNotFoundErrorType = {
  name: 'CountryNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Country not found',
  errorCode: 3028
}

export const GameCategoryNotFoundErrorType = {
  name: 'GameCategoryNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Game Category not found',
  errorCode: 3029
}

export const GameSubCategoryNotFoundErrorType = {
  name: 'GameSubCategoryNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Game Sub Category not found',
  errorCode: 3030
}

export const CategoryGameNotFoundErrorType = {
  name: 'CategoryGameNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Category Games not found',
  errorCode: 3031
}

export const FavoriteGamesNotFoundErrorType = {
  name: 'FavoriteGamesNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Favorite Games not found',
  errorCode: 3032
}

export const TenantNotFoundErrorType = {
  name: 'TenantNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Tenant not found',
  errorCode: 3033
}

export const TenantRegistrationFieldsNotFoundErrorType = {
  name: 'TenantRegistrationNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Tenant Registration fields not found',
  errorCode: 3034
}

export const DomainNotRegisteredErrorType = {
  name: 'DomainNotRegistered',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Domain Not Registered',
  errorCode: 3035
}

export const TenantLanguagesNotFoundErrorType = {
  name: 'TenantLanguagesNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Tenant Languages not found',
  errorCode: 3036
}

export const CmsNotFoundErrorType = {
  name: 'CmsNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Cms not found',
  errorCode: 3037
}

export const BonusNotFoundErrorType = {
  name: 'BonusNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Bonus not found',
  errorCode: 3038
}

export const MerchantNotFoundErrorType = {
  name: 'MerchantNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Merchant not found',
  errorCode: 3039
}

export const UnAuthorizeUserErrorType = {
  name: 'UnAuthorize',
  statusCode: StatusCodes.FORBIDDEN,
  isOperational: true,
  description: 'User is not authorized',
  errorCode: 3040
}

export const UserInActiveErrorType = {
  name: 'UserInActive',
  statusCode: StatusCodes.FORBIDDEN,
  isOperational: true,
  description: 'User Inactive',
  errorCode: 3041
}

export const SelfExclusionErrorType = {
  name: 'UserInActive',
  statusCode: StatusCodes.FORBIDDEN,
  isOperational: true,
  description: '',
  errorCode: 3042
}

export const LoginErrorType = {
  name: 'UserInActive',
  statusCode: StatusCodes.UNAUTHORIZED,
  isOperational: true,
  description: '',
  errorCode: 3043
}

export const EmailAlreadyVerifiedErrorType = {
  name: 'EmailAlreadyVerified',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Email already verified',
  errorCode: 3044
}

export const UserNameExistsErrorType = {
  name: 'UserNameExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Username already exists',
  errorCode: 3045
}

export const UserAlreadyExistErrorType = {
  name: 'UserAlreadyExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'User already exists',
  errorCode: 3046
}

export const CurrencyNotFoundErrorType = {
  name: 'CurrencyNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Currency not found',
  errorCode: 3047
}

export const NotPrimaryCurrencyErrorType = {
  name: 'NotPrimaryCurrency',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Currency is primary',
  errorCode: 3045
}

export const LanguageNotFoundErrorType = {
  name: 'LanguageNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Language not found',
  errorCode: 3048
}

export const GameNotFoundErrorType = {
  name: 'GameNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Game not found',
  errorCode: 3049
}

export const ResetPasswordTokenErrorType = {
  name: 'InvalidToken',
  statusCode: StatusCodes.UNAUTHORIZED,
  isOperational: true,
  description: 'Either reset password token not passed or it is expired',
  errorCode: 3050
}

export const EmailNotVerifiedErrorType = {
  name: 'ExternalNotVerified',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Email Not Verified',
  errorCode: 3051
}

export const EmailAlreadyExistsErrorType = {
  name: 'EmailAlreadyExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Email already exists',
  errorCode: 3052
}

export const MicroServiceSignatureInvalidErrorType = {
  name: 'MicroServiceSignatureInvalid',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Signature Mismatch',
  errorCode: 3053
}

export const BonusActiveErrorType = {
  name: 'BonusActive',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'You already have an ACTIVE bonus, If you want to continue cancel it first.',
  errorCode: 3054
}

export const IncorrectPasswordErrorType = {
  name: 'IncorrectPassword',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'This password is incorrect',
  errorCode: 3055
}

export const TakeABreakDayErrorType = {
  name: 'LimitsError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Days for take a break can be in range 1 to 30',
  errorCode: 3056
}

export const UserDisableUntilErrorType = {
  name: 'UserDisableUntil',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'User is disabled until ',
  errorCode: 3057
}

export const SessionTimeLimitErrorType = {
  name: 'SessionTimeLimit',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Session Time can be set between 1 to 24',
  errorCode: 3058
}

export const DocumentLabelsNotFoundErrorType = {
  name: 'DocumentLabelsNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Document Labels not found',
  errorCode: 3059
}

export const UserDocumentsNotFoundErrorType = {
  name: 'UserDocumentsNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'User document not found',
  errorCode: 3060
}

export const WrongUserDocumentsLevelErrorType = {
  name: 'WrongUserDocumentsLevel',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Please upload below level User document ',
  errorCode: 3060
}

export const DocumentsAlreadyUploadedErrorType = {
  name: 'DocumentsAlreadyUploaded',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Document already uploaded.',
  errorCode: 3060
}

export const ExternalApiErrorType = {
  name: 'ExternalApiError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'External api response ',
  errorCode: 3061
}

export const FavoriteGameExistsErrorType = {
  name: 'FavoriteGameExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Favorite Game already exists',
  errorCode: 3062
}

export const CasinoTransactionsNotFoundErrorType = {
  name: 'CasinoTransactionsNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Casino transactions not found',
  errorCode: 3063
}

export const FavoriteGameNotFoundErrorType = {
  name: 'FavoriteGameNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Favorite Game not found',
  errorCode: 3064
}

export const ActiveBonusErrorType = {
  name: 'ActiveBonusError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'You already have an availed bonus, to continue forfeit it first',
  errorCode: 3065
}

export const BonusAvailErrorType = {
  name: 'BonusAvailError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Bonus cannot be activated, try again later',
  errorCode: 3066
}

export const BonusValidityErrorType = {
  name: 'BonusValidityError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'You can activate this bonus on or after ',
  errorCode: 3067
}

export const CashbackErrorType = {
  name: 'CashbackError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'To claim, cash balance should be less than ',
  errorCode: 3068
}

export const PendingWithdrawRequestExistErrorType = {
  name: 'PendingWithdrawRequestExist',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Bonus cannot be claimed, pending withdrawal requests exists.',
  errorCode: 3070
}

export const TransactionHandlerErrorType = {
  name: 'TransactionHandlerError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Transaction handler error ',
  errorCode: 3071
}

export const CashbackLapsedErrorType = {
  name: 'CashbackLapsedError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'You did not have enough losses to get cashback',
  errorCode: 3072
}

export const BalanceErrorType = {
  name: 'BalanceError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Insufficient balance',
  errorCode: 3073
}

export const BonusIssueErrorType = {
  name: 'BonusIssueError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Bonus cannot be issued.',
  errorCode: 3074
}

export const BonusClaimErrorType = {
  name: 'BonusClaimError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Bonus cannot be claimed.',
  errorCode: 3075
}

export const InvalidBonusErrorType = {
  name: 'InvalidBonusError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Amount can be issued only in deposit Bonus.',
  errorCode: 3076
}

export const UserBonusErrorType = {
  name: 'UserBonusError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Action cannot be performed, bonus is claimed by user itself.',
  errorCode: 3077
}

export const BonusDeleteErrorType = {
  name: 'BonusDeleteError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Bonus has already cancelled or expired',
  errorCode: 3078
}

export const WithdrawRequestNotFoundErrorType = {
  name: 'WithdrawRequestNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Withdrawal request not found.',
  errorCode: 3079
}

export const InvaildFileErrorType = {
  name: 'InvalidFile',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Invalid File .',
  errorCode: 3080
}

export const PaymentProviderNotFoundErrorType = {
  name: 'PaymentProviderNotFound',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Payment providers not found',
  errorCode: 3081
}

export const ProviderInactiveErrorType = {
  name: 'PaymentProviderError',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Payment failed, Payment provider is in-active or not supported for your region.',
  errorCode: 3082
}

export const PaymentFailedErrorType = {
  name: 'PaymentFailedError',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Payment failed',
  errorCode: 3083
}

export const ThemeNotFoundErrorType = {
  name: 'ThemeNotFound',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Theme Not Found',
  errorCode: 3084
}

export const ReviewNotFoundErrorType = {
  name: 'ReviewNotFound',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Review not found',
  errorCode: 3085
}

export const DepositLimitErrorType = {
  name: 'DepositLimitReached',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Deposit limit reached',
  errorCode: 3086
}

export const AccountVerificationErrorType = {
  name: 'AccountVerificationRequired',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Account verification required',
  errorCode: 3087
}

export const SportsBettingTransactionsNotFoundErrorType = {
  name: 'SportsBettingTransactionsNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Sports Betting transactions not found',
  errorCode: 3088
}

export const MatchIdErrorType = {
  name: 'MatchIdError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Match Id Can not be Same',
  errorCode: 3089
}

export const NotEnoughBalanceErrorType = {
  name: 'NotEnoughBalanceErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Not Enough Balance.',
  errorCode: 3089
}

export const MatchEndedErrorType = {
  name: 'MatchEndedError',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Match Ended or Cancelled',
  errorCode: 3090
}
export const MatchAlreadyPassedErrorType = {
  name: 'MatchAlreadyPassedError',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Match Already Passed ',
  errorCode: 3091
}
export const MatchMarketAlreadySettledErrorType = {
  name: 'MatchMarketAlreadySettledError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Match Market Already Settled',
  errorCode: 3092
}
export const CurrentlyNotAcceptingBetErrorType = {
  name: 'CurrentlyNotAcceptingBetError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Currently Not Accepting Bet For This Match',
  errorCode: 3093
}
export const OutcomeNotActiveErrorType = {
  name: 'OutcomeNotActiveError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'cash out can not process outcome not active',
  errorCode: 3094
}
export const BetAlreadyProcessedErrorType = {
  name: 'BetAlreadyProcessed',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'bet already processed',
  errorCode: 3095
}

export const FavoriteMatchNotFound = {
  name: 'favoriteMatchNotFound',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Match Not Found',
  errorCode: 3096
}

export const MinOddLimitErrorType = {
  name: 'MinOddLimitError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Odd Should Be Greater Than Mininum Odd',
  errorCode: 3097
}
export const MaxOddLimitErrorType = {
  name: 'MaxOddLimitError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Odd Should Be Less Than Maximum Odd',
  errorCode: 3098
}
export const MaxEventCountErrorType = {
  name: 'MaxEventCountError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Event Should Be Less Than Maximum Event',
  errorCode: 3099
}
export const MaxMarketOutcomeCountErrorType = {
  name: 'MaxMarketOutcomeCountError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Market OutCome Should Be Less Than Maximum Market Outcome',
  errorCode: 3100
}

export const OutcomeNotActiveForBetErrorType = {
  name: 'OutcomeNotActiveForBetError',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'You can not place bet on this',
  errorCode: 3101
}
export const MatchCancelledErrorType = {
  name: 'MatchCancelledError',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Match Cancelled',
  errorCode: 3102
}
export const MatchMarketStoppedErrorType = {
  name: 'MatchMarketStoppedError',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Match Market Stopped',
  errorCode: 3103
}

export const InvalidStake = {
  name: 'InvalidStake',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'invalid stake',
  errorCode: 3104
}

export const OddsDoesNotMatchErrorType = {
  name: 'OddsDoesNotMatchErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Odds Mismatched',
  errorCode: 3105
}

export const NoOutcomeFoundErrorType = {
  name: 'NoOutcomeFoundErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Outcome does not exits',
  errorCode: 3106
}

export const BetSlipNotFoundErrorType = {
  name: 'BetSlipNotFoundErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Betslip does not exits',
  errorCode: 3107
}

export const CashOutNotAvailableErrorType = {
  name: 'CashOutNotAvailableErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Cashout not available',
  errorCode: 3108
}

export const AlreadyCashedOutErrorType = {
  name: 'AlreadyCashedOutErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Already Cashout .',
  errorCode: 3109
}

export const MarketAlreadySettledErrorType = {
  name: 'MarketAlreadySettledErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Market Already Settled.',
  errorCode: 3110
}

export const NoMatchResultFoundErrorType = {
  name: 'NoMatchResultFoundErrorType',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'No Match Result Found.',
  errorCode: 3111
}

export const SubCategoryRequiredErrorType = {
  name: 'SubCategoryIdRequired',
  statusCode: StatusCodes.NOT_FOUND,
  isOperational: true,
  description: 'Sub Category Id Required',
  errorCode: 3112
}

export const TokenRequiredErrorType = {
  name: 'TokenRequired',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'access token required for socket connection',
  errorCode: 3039
}

export const AgeIsBelow18ErrorType = {
  name: 'UserAgeIsBelow18',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'The user\'s age must be 18 years or above.',
  errorCode: 3046
}

export const UpdateUserKycLevelErrorType = {
  name: 'UpdateUserKycLevel',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'User kyc level must be greater than or equal to 2',
  errorCode: 3116
}

export const AlreadyRequestedErrorType = {
  name: 'AlreadyRequested',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Already requested for affliate user.',
  errorCode: 3116
}

export const EmailNotExistsErrorType = {
  name: 'EmailNotExists',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Email not exists',
  errorCode: 3118
}


export const GameNotActiveErrorType = {
  name: 'GameNotAcive',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Game is not active',
  errorCode: 3119
}

export const WithdrawalErrorType = {
  name: 'WithdrawalErrorType',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Some error in withdrawal. Please contact Admin',
  errorCode: 3120
}

export const CurrentAndNewPasswordSameErrorType = {
  name: 'CurrentAndNewPasswordSame',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'Current and new Password are same',
  errorCode: 3121
}

export const InvalidUserGroupErrorType = {
  name: 'InvalidUserGroup',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'User group in invalid for bonus',
  errorCode: 312
}

export const AlreadyUsedBonusErrorType = {
  name: 'AlreadyUsedBonus',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'You have already used this bonus',
  errorCode: 312
}

export const NotEligibleForBonusErrorType = {
  name: 'NotEligibleForBonus',
  statusCode: StatusCodes.BAD_REQUEST,
  isOperational: true,
  description: 'You are not eligiable for this bonus',
  errorCode: 312
}
