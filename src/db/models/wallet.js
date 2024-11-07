'use strict'

module.exports = function (sequelize, DataTypes) {
  const Wallet = sequelize.define('Wallet', {
    walletId: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    amount: {
      type: DataTypes.DOUBLE,
      allowNull: true,
      defaultValue: 0.0
    },
    ownerId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    currencyId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    nonCashAmount: {
      type: DataTypes.DOUBLE,
      allowNull: true,
      defaultValue: 0.0
    },
    isPrimary: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    totalAmount: {
      type: DataTypes.VIRTUAL,
      get () {
        return parseFloat((parseFloat(this.amount) + parseFloat(this.nonCashAmount)).toFixed(2))
      }
    }
  }, {
    sequelize,
    tableName: 'wallets',
    schema: 'public',
    timestamps: true,
    underscored: true
  })

  Wallet.associate = function (model) {
    Wallet.hasMany(model.TransactionBanking, {
      as: 'transactionBankings',
      foreignKey: 'walletId',
      onDelete: 'cascade'
    })
    Wallet.hasMany(model.CasinoTransaction, {
      as: 'casinoTransactions',
      foreignKey: 'walletId',
      onDelete: 'cascade'
    })
    Wallet.belongsTo(model.Currency, { foreignKey: 'currencyId' })
  }

  return Wallet
}
