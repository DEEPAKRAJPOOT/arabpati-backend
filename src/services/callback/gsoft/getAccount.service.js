import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'


export default class GetAccountService extends ServiceBase {
    async run() {
        const { accountid, gamesessionid } = this.args
        try {
            const user = await db.User.findOne({
                where: { userId: accountid },
                attributes: ['userId'],
                include: {
                    model: db.Wallet,
                    where: { isPrimary: true },
                    attributes: ['amount'],
                    required: true
                }
            })
            if (!user) return { code: 1003 }
            return {
                code: 200,
                status: "Success",
                accountid: user.userId,
                city: user?.city || 'Vegas',
                country: 'US',
                currency: 'EUR',
                gamesessionid: gamesessionid,
                real_balance: user.Wallets[0]?.amount,
                bonus_balance: 0,
            }
        } catch (err) {
            throw new AppError(Errors.INTERNAL_SERVER)
        }
    }
}
