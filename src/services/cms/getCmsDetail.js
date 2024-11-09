import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import { getOne } from '../helper/crud'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'
import { DEFAULT_LANGUAGE } from '@src/utils/constant'
import { getDynamicDataValue, insertDynamicDataInCmsTemplate } from '../helper/email'

const schema = {
  type: 'object',
  properties: {
    cmsPageId: { type: 'string' },
    cmsSlug: { type: 'string' },
    language: { type: ['string', 'null'] }
  },
  required: ['cmsSlug']
}

const constraints = ajv.compile(schema)
export class GetCmsPageService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    let { cmsPageId, cmsSlug, language } = this.args

    try {
      let query
      if (cmsPageId) query = { cmsPageId }
      if (cmsSlug) query = { slug: cmsSlug }
      if (!language) language = DEFAULT_LANGUAGE

      const cmsDetails = await getOne({ model: db.CmsPage, data: query })

      if (!cmsDetails) throw new AppError(Errors.CMS_NOT_FOUND)
      if (!cmsDetails.content[language]) language = DEFAULT_LANGUAGE
      // cmsDetails.content = insertDynamicDataInCmsTemplate({ template: cmsDetails.content[language], dynamicData: await getDynamicDataValue() })

      return { cmsDetails, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
