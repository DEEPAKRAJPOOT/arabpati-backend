import ajv from '@src/libs/ajv'
import config from '@src/configs/app.config'
import { removeLogo } from '@src/utils/common'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'

const schema = {
  type: 'object',
  properties: {
    user: { type: 'object' }
  },
  required: ['user']
}

const constraints = ajv.compile(schema)

export class RemoveProfileImageService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    const { user } = this.args

    try {
      const profileImageName = user.profileImage.split(/[.-]+/)
      const profileImageType = profileImageName.pop()

      const key = `${config.get('env')}/user_profile_image/${user.userId}-${profileImageName.pop()}.${profileImageType}`

      await removeLogo(key)
      await user.set({ profileImage: null }).save()

      return { success: true, message: SUCCESS_MSG.REMOVE_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
