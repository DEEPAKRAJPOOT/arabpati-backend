import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { getOne } from '../helper/crud'
import { SUCCESS_MSG } from '@src/utils/success'

const schema = {
  type: 'object',
  properties: {
    id: { type: 'number' }
  },
  required: ['id']
}

const constraints = ajv.compile(schema)

export class GetWalletAmountService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    const { id } = this.args

    try {
      const amount = await getOne({ model: db.Wallet, data: { ownerId: id }, as: 'userWallet', attributes: ['amount'] })
      return { amount, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
