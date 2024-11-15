'use strict'

module.exports = function (sequelize, DataTypes) {
  const Wallet = sequelize.define('Wallet', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    currencyId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    balance: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0
    }
  }, {
    timestamps: true,
    underscored: true,
    tableName: 'wallets'
  })

  Wallet.associate = function (models) {
    Wallet.belongsTo(models.User, { foreignKey: 'userId' })
    Wallet.belongsTo(models.Currency, { foreignKey: 'currencyId' })
    Wallet.hasMany(models.TransactionLedger, { foreignKey: 'walletId', onDelete: 'CASCADE' })
  }

  return Wallet
}
