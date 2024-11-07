import { GetDocumentLabelService, GetUserDocumentService, UpdateDocumentService } from '@src/services/userDocument'
import { OK } from '@src/utils/constant'
import { validateFile } from '@src/utils/common'
import { InvaildFileErrorType } from '@src/libs/errorTypes'
import { sendResponse } from '@src/helpers/response.helpers'

export default class DocumentController {
  static async getDocumentLabels (req, res, next) {
    try {
      const { result, successful, errors } = await GetDocumentLabelService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async getUserDocument (req, res, next) {
    try {
      const { result, successful, errors } = await GetUserDocumentService.execute(req.body)
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

  static async updateUserDocument (req, res, next) {
    try {
      const fileCheckResponse = validateFile(res, req.file)

      if (fileCheckResponse !== OK) {
        return next(InvaildFileErrorType)
      }

      const { result, successful, errors } = await UpdateDocumentService.execute({ ...req.body, document: req.file })
      sendResponse({ req, res, next }, { result, successful, serviceErrors: errors })
    } catch (error) {
      next(error)
    }
  }

}
