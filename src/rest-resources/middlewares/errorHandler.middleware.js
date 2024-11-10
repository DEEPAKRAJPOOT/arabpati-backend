
import { AppError, createError } from '@src/errors/app.error'
import { Errors } from '@src/errors/errorCodes'
import RequestInputValidationError from '@src/errors/requestInputValidation.error'

/**
 *
 * @memberof Rest Middleware
 * @export
 * @name errorHandlerMiddleware
 * @param {*} err
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
*/
export const errorHandlerMiddleware = (err, req, res, next) => {
  console.log(next, "nnnnexxxxttt", err)
  let formatedError = err
  // Handle any other errors
  if (!(err instanceof AppError)) {
    formatedError = createError(Errors.INTERNAL_ERROR, err)
  }

  if ((err instanceof RequestInputValidationError)) {
    formatedError = createError({ ...Errors.REQUEST_VALIDATION_ERROR, explanation: err.context }, err)
  }

  req?.context?.logger.error(
    err.name || Errors.INTERNAL_ERROR + `In ${req.path}`,
    {
      message: 'Empty errors array passed',
      context: { traceId: req?.context?.traceId },
      fault: err.message,
      context: err?.context
    })
  // Send the formatted error response
  res.status(err.httpStatusCode || 500).send({ data: {}, errors: formatedError.toResponse() })
}

// /**
//  *
//  * @memberof Rest Middleware
//  * @export
//  * @name errorHandlerMiddleware
//  * @param {*} err
//  * @param {import('express').Request} req
//  * @param {import('express').Response} res
//  * @param {import('express').NextFunction} next
//  */
// export default function errorHandlerMiddleware (err, req, res, next) {
//   let errorsAreTrusted = true
//   let responseStatusCode
//   const responseErrors = []

//   if (!(err instanceof Array)) {
//     err = [err]
//   }

//   const localizedInternalServerErrorType = getLocalizedError(InternalServerErrorType, res.__)

//   if (err instanceof Array && !_.isEmpty(err)) {
//     err.forEach(error => {
//       req?.context?.logger.error(
//         (error.name || InternalServerErrorType.name) + `In ${req.path}`,
//         {
//           message: error.message || error.description,
//           context: {
//             traceId: req?.context?.traceId,
//             query: req.query,
//             params: req.params,
//             body: req.body
//           },
//           fault: error.fields
//         })

//       if (!isTrustedError(error)) {
//         errorsAreTrusted = false
//       }

//       responseStatusCode = error.statusCode

//       const localizedError = getLocalizedError(error, res.__)

//       responseErrors.push(localizedError)
//     })
//   } else {
//     req?.context?.logger.error(
//       err.name || InternalServerErrorType.name + `In ${req.path}`,
//       {
//         message: 'Empty errors array passed',
//         context: { traceId: req?.context?.traceId }
//       })
//   }

//   if (errorsAreTrusted) {
//     res.status(responseStatusCode || StatusCodes.BAD_REQUEST).send({ data: {}, errors: responseErrors })
//   } else {
//     res
//       .status(StatusCodes.INTERNAL_SERVER_ERROR)
//       .send({
//         data: {},
//         errors: [{
//           traceId: req?.context?.traceId,
//           ...localizedInternalServerErrorType
//         }]
//       })
//   }

//   next()
// }
