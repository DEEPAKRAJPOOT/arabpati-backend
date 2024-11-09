import ajv from '@src/libs/ajv'
import { SUCCESS_MSG } from '@src/utils/success'
import ServiceBase from '@src/libs/serviceBase'
import { uploadHuaweiImage } from '@src/utils/common'
import { createNewEntity } from '../helper/crud'
import db from '@src/db/models'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'number' },
    file: { type: 'object' }
  },
  required: []
}

const constraints = ajv.compile(schema)

export class UploadImagesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    const { id, file } = this.args

    try {
      const document = await uploadHuaweiImage(file)
      const savedFile = await createNewEntity({
        model: db.UserDocument,
        data: {
          userId: id,
          documentUrl: document.documentUrl,
          documentName: document.fileName,
          status: document.status,
          actionee: id,
          actionPerformedAt: new Date().getTime()
        }
      })

      return { imageSignature: savedFile, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
