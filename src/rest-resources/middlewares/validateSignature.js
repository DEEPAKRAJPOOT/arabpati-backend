import CryptoJS from 'crypto-js'
import encode from 'crypto-js/enc-hex'

import { MicroServiceSignatureInvalidErrorType } from '@src/libs/errorTypes'
import config from '@src/configs/app.config'

export const validateSignature = async (req, res, next) => {
  const token = CryptoJS.HmacMD5(req.body, config.get('microService.accessToken')).toString(encode)

  if (token !== req.headers['micro-service-request-sign']) {
    return next(MicroServiceSignatureInvalidErrorType)
  }

  next()
}
