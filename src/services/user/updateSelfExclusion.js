import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import { SUCCESS_MSG } from '@src/utils/success'
import ServiceBase from '@src/libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'number' },
    selfExclusion: { type: 'string' }
  },
  required: ['id', 'selfExclusion']
}

const constraints = ajv.compile(schema)

export class UpdateSelfExclusionService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    const { id, selfExclusion } = this.args
    try {
      const selfExclusionUpdatedAt = new Date().getTime()
      const formateSelfExclusion = new Date(selfExclusion).getTime()

      const updatedUserDetails = await db.UserDetails.update({ selfExclusion: formateSelfExclusion, selfExclusionUpdatedAt }, {
        where: { userId: id }
      })

      return { updatedUserDetails, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
