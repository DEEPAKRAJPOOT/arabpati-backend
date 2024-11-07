import config from '@src/configs/app.config'
import axios from 'axios';
import ServiceBase from '@src/libs/serviceBase'


export class GetAuthenticationTokenService extends ServiceBase {
    async run() {
        try {
            const options = JSON.stringify({
                email: config.get('nowPayment.email'),
                password: config.get('nowPayment.password'),
            })
            try {
                const response = await axios({
                    method: 'POST',
                    url: `${config.get('nowPayment.url')}/v1/auth`,
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    data: options
                })
                if (!response) return this.addError('ProviderInactiveErrorType')
                return response.data

            }
            catch (error) {
                return this.addError('ProviderInactiveErrorType')
            }
        } catch (error) {
            return this.addError('InternalServerError')
        }
    }
}
