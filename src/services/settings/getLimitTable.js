import ajv from '@src/libs/ajv'
import { getLimitTable } from '../helper/casino'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'number' }
  },
  required: ['id']
}

const constraints = ajv.compile(schema)

export class GetLimitTableService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    const { id } = this.args

    try {
      const limitTable = await getLimitTable(id)

      return { limitTable, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
