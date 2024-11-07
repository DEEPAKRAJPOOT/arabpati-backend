'use strict'
import { AMOUNT_TYPE, TRANSACTION_STATUS, TRANSACTION_TYPE } from '@src/utils/constant'

module.exports = (sequelize, DataTypes) => {
  const TransactionBanking = sequelize.define('TransactionBanking', {
    transactionBankingId: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    actioneeId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    targetId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    walletId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    transactionId: {
      type: DataTypes.STRING,
      allowNull: true
    },
    transactionType: {
      type: DataTypes.ENUM(...Object.values(TRANSACTION_TYPE)),
      defaultValue: TRANSACTION_TYPE.DEPOSIT
    },
    currencyCode: {
      type: DataTypes.STRING,
      allowNull: true
    },
    conversionRate: {
      type: DataTypes.DOUBLE,
      allowNull: true
    },
    primaryCurrencyAmount: {
      type: DataTypes.DOUBLE,
      allowNull: true
    },
    amountType: {
      type: DataTypes.INTEGER,
      defaultValue: AMOUNT_TYPE.CASH
    },
    amount: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    beforeBalance: {
      type: DataTypes.DOUBLE
    },
    paymentProvider: {
      type: DataTypes.STRING,
      allowNull: true
    },
    status: {
      type: DataTypes.INTEGER,
      defaultValue: TRANSACTION_STATUS.PENDING
    },
    moreDetails: {
      type: DataTypes.JSONB,
      allowNull: true
    }

  }, {
    sequelize,
    tableName: 'transaction_bankings',
    schema: 'public',
    timestamps: true,
    underscored: true
  })

  TransactionBanking.associate = function (models) {
    TransactionBanking.belongsTo(models.Wallet, {
      as: 'wallet',
      foreignKey: 'walletId'
    })
    TransactionBanking.belongsTo(models.User, {
      foreignKey: 'targetId',
      targetKey: 'userId',
      as: 'transactionUser'
    })
  }

  return TransactionBanking
}
