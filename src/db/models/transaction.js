'use strict'

const { TRANSACTION_TYPES } = require("@src/utils/constants/public.constants")

module.exports = (sequelize, DataTypes) => {
    const Transaction = sequelize.define('Transaction', {
        transactionId: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            refrences: {
                model: 'users',
                key: 'user_id'
            }
        },
        type: {
            type: DataTypes.ENUM(Object.values(TRANSACTION_TYPES)),
            allowNull: false
        },
        // Stored field for totalAmount
        moreDetails: {
            type: DataTypes.JSONB(),
            allowNull: true,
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
        tableName: 'transactions',
        timestamps: false,
        underscored: true
    })

    Transaction.associate = (models) => {
        Transaction.belongsTo(models.User, { foreignKey: 'userId' })
        Transaction.hasMany(models.TransactionLedger, { foreignKey: 'transactionId' })
    }

    return Transaction
}
