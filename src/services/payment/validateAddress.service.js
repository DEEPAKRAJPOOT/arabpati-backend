import { config } from '@src/configs/config';
import ServiceError from '@src/errors/service.error';
import axios from 'axios';
import ServiceBase from '@src/libs/serviceBase';

export class ValidateWalletAddress extends ServiceBase {
    async run() {

        try {
            const data = JSON.stringify({
                address: this.args.address,
                currency: this.args.currencyCode,
                extra_id: null
            })
            const resConfig = {
                method: 'post',
                maxBodyLength: Infinity,
                url: config.get('now_payment.payment_url') + '/payout/validate-address',
                headers: {
                    'x-api-key': config.get('now_payment.api_key'),
                    'Content-Type': 'application/json'
                },
                data
            }
            const response = await axios(resConfig)

            return response.data
        } catch (err) {
            throw new ServiceError(err)
        }
    }
}