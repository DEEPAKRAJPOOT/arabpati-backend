import express from 'express'

import { bannerRouter } from './banner.router'
import { casinoRouter } from './casino.router'
import { gsoftRouter } from './gsoft.router'
import { siteRouter } from './site.router'
import { userRouter } from './user.router'
// import { documentRouter } from './document.router'
// import { affiliateRouter } from './affiliate.router'
import { paymentRouter } from './payment.router'
// import {  } from './payment.router'
// import contextMiddleware from '@src/rest-resources/middlewares/context.middleware'
import requestValidationMiddleware from '@src/rest-resources/middlewares/requestValidation.middleware'
import responseValidationMiddleware from '@src/rest-resources/middlewares/responseValidation.middleware'

const v1router = express.Router()

v1router.use('/user', requestValidationMiddleware({}), userRouter, responseValidationMiddleware({}))
v1router.use('/casino', requestValidationMiddleware({}), casinoRouter, responseValidationMiddleware({}))
v1router.use('/banner', requestValidationMiddleware({}), bannerRouter, responseValidationMiddleware({}))
v1router.use('/callback/gsoft', requestValidationMiddleware({}), gsoftRouter, responseValidationMiddleware({}))
v1router.use('/payment', requestValidationMiddleware({}), paymentRouter, responseValidationMiddleware({}))
v1router.use('/', requestValidationMiddleware({}), siteRouter, responseValidationMiddleware({}))

// v1router.use('/affiliate', requestValidationMiddleware({}), contextMiddleware(false), affiliateRouter, responseValidationMiddleware({}))

export default v1router
