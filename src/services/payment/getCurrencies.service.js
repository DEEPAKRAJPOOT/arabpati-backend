import ServiceBase from '@src/libs/serviceBase';
import axios from 'axios';


export class GetPaymentCurrencyService extends ServiceBase {
    async run() {
        try {

            console.log(nowpaymentsConfig.url + '/v1/currencies?fixed_rate=true')
            const response = await axios({
                method: 'GET',
                url: nowpaymentsConfig.url + '/currencies?fixed_rate=true',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': nowpaymentsConfig.apiKey
                },
            })
            if (!response) return this.addError('PaymentFailedErrorType')
            const data = response.data.currencies
            return data

        } catch (error) {
            return this.addError('InternalServerError')
        }
    }
}
