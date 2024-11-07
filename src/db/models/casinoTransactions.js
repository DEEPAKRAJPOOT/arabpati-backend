'use strict'
import { TRANSACTION_STATUS, AMOUNT_TYPE } from '@src/utils/constant'

module.exports = (sequelize, DataTypes) => {
  const CasinoTransaction = sequelize.define('CasinoTransaction', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    transactionId: {
      type: DataTypes.STRING,
      defaultValue: DataTypes.UUIDV4
    },
    walletId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    casinoGameId: {
      type: DataTypes.STRING,
      allowNull: true
    },
    gameRoundId: {
      type: DataTypes.STRING,
      allowNull: true,
      comment: 'game round id'
    },
    actionType: {
      type: DataTypes.ENUM('credit', 'debit', 'bet', 'win', 'refund', 'rollback', 'bonuswin', 'jackpotwin', 'promowin'),
      allowNull: false
    },
    amount: {
      type: DataTypes.FLOAT,
      allowNull: true,
      defaultValue: 0
    },
    status: {
      type: DataTypes.ENUM(0, 1, 2, 3, 4, 5, 6, 7),
      allowNull: false,
      defaultValue: TRANSACTION_STATUS.PENDING
    },
    currencyCode: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    amountType: {
      type: DataTypes.INTEGER,
      defaultValue: AMOUNT_TYPE.CASH
    },
    beforeBalance: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    afterBalance: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    primaryCurrencyAmount: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    conversionRate: {
      type: DataTypes.DOUBLE
    },
    isSticky: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    userBonusId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    moreDetails: {
      type: DataTypes.JSONB,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'casino_transactions',
    schema: 'public',
    timestamps: true,
    underscored: true
  })

  CasinoTransaction.associate = function (models) {
    CasinoTransaction.belongsTo(models.Wallet, {
      foreignKey: 'walletId'
    })
    CasinoTransaction.belongsTo(models.User, {
      foreignKey: 'userId'
    })

    CasinoTransaction.belongsTo(models.CasinoGame, {
      foreignKey: 'casinoGameId',
      targetKey: 'casinoGameId'
    })
  }

  return CasinoTransaction
}
