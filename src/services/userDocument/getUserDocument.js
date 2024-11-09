import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import ajv from '@src/libs/ajv'
import db from '@src/db/models'
import { SUCCESS_MSG } from '@src/utils/success'
import ServiceBase from '@src/libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'number' }
  },
  required: ['id']
}

const constraints = ajv.compile(schema)

export class GetUserDocumentService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    const { id } = this.args

    try {
      const userDocument = await db.UserDocument.findAndCountAll({
        where: { userId: id },
        attributes: {
          exclude: ['createdAt', 'updatedAt', 'actionee', 'actionPerformedAt']
        }
      })

      if (!userDocument) throw new AppError(Errors.USER_DOCUMENTS_NOT_FOUND)

      return { userDocument, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
