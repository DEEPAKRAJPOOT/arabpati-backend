import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import axios from 'axios';
import config from '@src/configs/app.config'
import ServiceBase from '@src/libs/serviceBase'


export class GetCurrencyConversionService extends ServiceBase {
    async run() {
        try {
            const resConfig = {
                method: 'get',
                maxBodyLength: Infinity,
                url: config.get('nowPayment.url') + '/v1/estimate?amount=' + this.args.amount + '&currency_from='+ this.args.convertFrom + '&currency_to=' + this.args.convertTo,
                headers: {
                    'x-api-key': config.get('nowPayment.apiKey')
                }
            }
            const response = await axios(resConfig)
            return response.data

        } catch (error) {
            console.log(error)
            throw new AppError(Errors.INTERNAL_SERVER_ERROR)
        }
    }
}

