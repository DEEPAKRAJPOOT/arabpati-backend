import db from '@src/db/models'
import { getOne } from '../helper/crud'
import { SUCCESS_MSG } from '@src/utils/success'
import ServiceBase from '@src/libs/serviceBase'

export class GetLanguageService extends ServiceBase {
  async run () {
    try {
      const languages = await getOne({
        model: db.GlobalSetting,
        data: { key: 'SITE_INFORMATION' },
        attributes: ['value']
      })

      if (!languages) return this.addError('TenantLanguagesNotFoundErrorType')

      return { languages: languages.value.languages, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
