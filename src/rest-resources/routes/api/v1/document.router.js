import multer from 'multer'
import express from 'express'

import contextMiddleware from '@src/rest-resources/middlewares/context.middleware'
import DocumentController from '@src/rest-resources/controllers/document.controllers'
import { isUserAuthenticated } from '@src/rest-resources/middlewares/isUserAuthenticated'

const upload = multer()
const args = { mergeParams: true }
const documentRouter = express.Router(args)

documentRouter.route('/get-documents').get(contextMiddleware(false), isUserAuthenticated, DocumentController.getUserDocument)

documentRouter.route('/get-document-label').get(contextMiddleware(false), isUserAuthenticated, DocumentController.getDocumentLabels)

documentRouter.route('/update-user-document').put(contextMiddleware(true), upload.single('document'), isUserAuthenticated, DocumentController.updateUserDocument)

export { documentRouter }
