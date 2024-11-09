import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import jwt from 'jsonwebtoken'
import config from '@src/configs/app.config'
import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'
import { createNewEntity, getAll, getOne, updateEntity } from '../helper/crud'
import { sendEmail } from '../helper/email' // sendDynamicMail
import { encryptPassword } from '@src/utils/common'
import { EMAIL_TEMPLATE_TYPES, EMAIL_SUBJECTS, SIGN_IN_TYPE } from '@src/utils/constant'
import { PragmaticCreatePlayerService } from '../casino'

const schema = {
  type: 'object',
  properties: {
    firstName: {
      type: 'string'
    },
    lastName: {
      type: 'string'
    },
    email: {
      type: 'string',
      format: 'email'
    },
    password: {
      type: 'string'
    },
    phone: {
      type: ['string', 'null']
    },
    gender: {
      type: 'string',
      enum: ['Female', 'Male', 'F', 'M', 'Not to say', 'Other']
    },
    currencyCode: {
      type: 'string',
      minLength: 3,
      maxLength: 3,
      pattern: '^[a-zA-Z]*$'
    },
    dateOfBirth: {
      type: 'string'
    },
    username: {
      type: 'string',
      pattern: '^[A-Za-z][A-Za-z0-9_]{2,49}$'
    },
    countryCode: {
      type: 'string',
      minLength: 2,
      maxLength: 8
    },
    uniqueKey: {
      type: 'string'
    },
    signInType: {
      type: 'string',
      enum: Object.values(SIGN_IN_TYPE)
    }
  },
  required: ['email', 'password', 'signInType']
}

const constraints = ajv.compile(schema)

export class UserSocialSignUpService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    let kycStatus
    let {
      firstName, lastName, email, password, phone, phoneCode, gender, dateOfBirth,
      username, countryCode, signInType
    } = this.args
    const transaction = await db.sequelize.transaction()

    try {
      email = email.toLowerCase()

      const checkUserExist = await getOne({
        model: db.User,
        data: { email },
        attributes: ['email'],
        transaction: transaction
      })

      if (checkUserExist && checkUserExist.email === email) return { checkUserExist, message: SUCCESS_MSG.CREATE_SUCCESS }

      if (username) {
        const usernameCheck = await getOne({ model: db.User, data: { username }, attributes: ['username'], transaction: transaction })
        if (usernameCheck) throw new AppError(Errors.USER_NAME_EXISTS)
      }
      const newUser = {
        firstName,
        lastName,
        email,
        password: encryptPassword(password),
        phone,
        phoneCode,
        gender,
        currencyCode: 'IDR',
        dateOfBirth,
        username,
        countryCode,
        signInType
      }

      // const globalConfig = await getOne({
      //   model: db.GlobalSetting,
      //   data: { key: 'SITE_INFORMATION' },
      //   transaction: transaction
      // })

      const currencies = (await getAll({
        model: db.Currency,
        data: { isActive: true },
        attributes: ['currencyId']
      })).map((obj) => { return obj.currencyId })

      const walletObjects = currencies.map(currencyId => ({
        currencyId: currencyId,
        amount: 0,
        nonCashAmount: 0,
        winningAmount: 0
      }))

      const createUser = await createNewEntity({
        model: db.User,
        data: {
          ...newUser,
          isEmailVerified: true,
          kycStatus,
          locale: 'EN',
          userWallets: walletObjects,
          userDetails: {
            disableReason: 'NO'
          }
        },
        include: [
          {
            model: db.Wallet,
            as: 'userWallets',
            include: {
              model: db.Currency,
              as: 'currency',
              attributes: ['code', 'currencyId']
            }
          }, {
            model: db.UserDetails,
            as: 'userDetails',
            attributes: ['bannerText']
          }
        ],
        transaction: transaction
      })

      delete createUser.password
      const origin = config.get('app.userFrontendUrl')

      await createNewEntity({
        model: db.Limit,
        data: { userId: createUser.userId },
        transaction: transaction
      })

     await transaction.commit()

      const emailToken = jwt.sign({ userId: createUser.uniqueId }, config.get('jwt.emailTokenKey'), { expiresIn: config.get('jwt.emailTokenExpiry') })

      // createUser.emailVerificationSent =  await sendEmail({
      //   user: createUser,
      //   emailTemplate: EMAIL_TEMPLATE_TYPES.EMAIL_VERIFICATION,
      //   data: {
      //     link: `${origin}/verify-email?emailToken=${emailToken}`,
      //     subject: EMAIL_SUBJECTS[createUser.locale].verification || EMAIL_SUBJECTS.EN.verification
      //   },
      //   message: SUCCESS_MSG.EMAIL_SENT
      // })

      // if (createUser.emailVerificationSent.message.status === 200) {
      // }

      createUser.emailToken = emailToken

      await updateEntity({
        model: db.User,
        data: { emailToken },
        values: { userId: createUser.userId }
      })
      // create player on PP system
      await PragmaticCreatePlayerService.execute({ userId: createUser.userId })

      return { createUser, message: SUCCESS_MSG.CREATE_SUCCESS }
    } catch (error) {
      await transaction.rollback()
      this.addError('InternalServerErrorType', error)
    }
  }
}
