import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'


export default class GetBalanceService extends ServiceBase {
    async run() {
        const { accountid, gamesessionid, nogsgameid } = this.args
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
                balance: user.Wallets[0].amount,
                bonus_balance: 0,
                real_balance: user.Wallets[0].amount,
                game_mode: 1
            }
        } catch (err) {
            console.log(err)
            return { code: 1, status: "Failed" }
        }
    }
}
