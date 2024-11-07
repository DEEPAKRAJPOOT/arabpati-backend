import _ from 'lodash'
import * as errorTypes from '@src/libs/errorTypes'
import BaseError from '@src/errors/base.error'
import { extractErrorAttributes } from '@src/utils/error.utils'
import { GSOFT_STATUS } from '@src/utils/constants/casino.constants'

export const sendResponse = ({ req, res, next }, { successful, result, serviceErrors, defaultError }) => {
  if (successful && !_.isEmpty(result)) {
    res.payload = { data: result, errors: [] }
    next()
  } else {
    if (!_.isEmpty(serviceErrors)) {
      let responseErrors = extractErrorAttributes(serviceErrors).map(errorAttr => errorTypes[errorAttr] || errorAttr)

      if (responseErrors[0].errorCode === 3067 || responseErrors[0].errorCode === 3068) {
        const dataObject = Object.values(serviceErrors)[0]
        const errMsg = Object.values(dataObject)[0].split('Type ')[1]

        responseErrors = { ...responseErrors[0], description: responseErrors[0].description + errMsg }
      }

      return next(responseErrors)
    }
    const responseError = new BaseError({ ...defaultError })
    next(responseError)
  }
}

export const sendSocketResponse = ({ reqData, resCallback }, { successful, result, serviceErrors, defaultError }) => {
  if (successful && !_.isEmpty(result)) {
    return resCallback({ data: result, errors: [] })
  } else {
    if (!_.isEmpty(serviceErrors)) {
      // executed when addError is called from service
      const responseErrors = extractErrorAttributes(serviceErrors).map(errorAttr => errorTypes[errorAttr] || errorAttr)
      return resCallback({ data: {}, errors: responseErrors })
    }
    const responseError = new BaseError({ ...defaultError })
    return resCallback({ data: {}, errors: [responseError] })
  }
}


export const sendGSoftResponse = ({ req, res, next }, { successful, result, serviceErrors, defaultError }) => {
  if (successful && !_.isEmpty(result)) {
    console.log(result)
    const status = GSOFT_STATUS[result.code] || { message: 'Unknown error', code: result.code };

    res.payload = {
      ...result,
      apiversion: req.query?.apiversion,
      ...status
    };

    res.status(200).json(res.payload);
  }
  else {
    if (!_.isEmpty(serviceErrors)) {
      res.status(200).json({ ...GSOFT_STATUS.TECHNICAL_ERROR, apiversion: req.query?.apiversion })
    }
  }
}

