'use strict'

module.exports = (sequelize, DataTypes) => {
  const TransactionLedger = sequelize.define('TransactionLedger', {
    transactionId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    transactionType: {
      type: DataTypes.ENUM(
        'PURCHASE', 'REDEEM', 'CASINOBET', 'REFUND', 'WIN', 'BONUS_CASHED', 'BONUS_DEPOSIT'
      ),
      allowNull: false
    },
    module: {
      type: DataTypes.ENUM('BANKING', 'CASINO'),
      allowNull: false
    },
    // Stored field for totalAmount
    totalAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'transaction_ledger',
    timestamps: false
  })

  TransactionLedger.associate = (models) => {
    TransactionLedger.belongsTo(models.User, { foreignKey: 'userId' })
    TransactionLedger.hasMany(models.TransactionLineItem, { foreignKey: 'transactionId' })
  }

  return TransactionLedger
}
