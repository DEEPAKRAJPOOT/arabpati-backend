'use strict'

import { LEDGER_TRANSACTION_TYPES, LEDGER_TYPES } from '@src/utils/constants/public.constants'

module.exports = (sequelize, DataTypes) => {
    const TransactionLedger = sequelize.define('TransactionLedger', {
        ledgerId: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        transactionId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'transactions',
                key: 'transaction_id'
            }
        },
        transactionType: {
            type: DataTypes.ENUM(Object.values(LEDGER_TRANSACTION_TYPES)),
            allowNull: false
        },
        walletId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'wallets',
                key: 'id'
            }
        },
        currencyCode: {
            type: DataTypes.STRING(10),
            allowNull: false,
            references: {
                model: 'currencies',
                key: 'code'
            }
        },
        amount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        direction: {
            type: DataTypes.ENUM(Object.values(LEDGER_TYPES)),
            allowNull: false
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        updatedAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        }
    }, {
        tableName: 'transaction_ledgers',
        timestamps: false,
        underscored: true
    })

    TransactionLedger.associate = (models) => {
        TransactionLedger.belongsTo(models.Transaction, { foreignKey: 'transactionId' })
        TransactionLedger.belongsTo(models.Wallet, { foreignKey: 'walletId' })
        TransactionLedger.belongsTo(models.Currency, { foreignKey: 'currencyCode', targetKey: 'code' })
    }

    return TransactionLedger
}

