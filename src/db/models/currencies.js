'use strict'

module.exports = function (sequelize, DataTypes) {
  const Currency = sequelize.define('Currency', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    code: {
      type: DataTypes.STRING(3),
      allowNull: false,
      unique: true
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false
    }
  }, {
    timestamps: true,
    underscored: true,
    tableName: 'currencies'
  })

  Currency.associate = (models) => {
    Currency.hasMany(models.Wallet, { foreignKey: 'currencyId', onDelete: 'CASCADE' })
  }

  return Currency
}
