'use strict'

module.exports = (sequelize, DataTypes) => {
  const TransactionLineItem = sequelize.define('TransactionLineItem', {
    lineItemId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    transactionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'transaction_ledger',
        key: 'transaction_id'
      }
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
      type: DataTypes.STRING(3),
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
      type: DataTypes.ENUM('DEBIT', 'CREDIT'),
      allowNull: false
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'transaction_line_items',
    timestamps: false,
    hooks: {
      afterCreate: async (lineItem, options) => {
        await updateTransactionLedgerTotal(lineItem.transactionId)
      },
      afterUpdate: async (lineItem, options) => {
        await updateTransactionLedgerTotal(lineItem.transactionId)
      },
      afterDestroy: async (lineItem, options) => {
        await updateTransactionLedgerTotal(lineItem.transactionId)
      }
    }
  })

  TransactionLineItem.associate = (models) => {
    TransactionLineItem.belongsTo(models.TransactionLedger, { foreignKey: 'transactionId' })
    TransactionLineItem.belongsTo(models.Wallet, { foreignKey: 'walletId' })
    TransactionLineItem.belongsTo(models.Currency, { foreignKey: 'currencyCode', targetKey: 'code' })
  }

  return TransactionLineItem
}

// Helper function to update totalAmount in TransactionLedger
async function updateTransactionLedgerTotal (transactionId) {
  const TransactionLineItem = require('./transactionLineItem')
  const TransactionLedger = require('./transactionLedger')

  const totalAmount = await TransactionLineItem.sum('amount', {
    where: { transactionId }
  })

  await TransactionLedger.update({ totalAmount }, { where: { transactionId } })
}
