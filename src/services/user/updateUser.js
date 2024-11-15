import { Errors } from '@src/errors/errorCodes'
import { AppError } from '@src/errors/app.error'
import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'
import { isOver18 } from '@src/utils/common'

export class UpdateUserService extends ServiceBase {
  async run () {
    const { userId, dateOfBirth } = this.args
    const transaction = this.context.sequelizeTransaction
    try {
      if (isOver18(dateOfBirth)) throw new AppError(Errors.AGE_IS_BELOW18)
      const user = await db.User.findOne({
        where: { userId },
        transaction
      })

      await user.set({ dateOfBirth: new Date(dateOfBirth) }).save({ transaction })

      return { success: true }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
