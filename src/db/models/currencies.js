'use strict'
import { TYPE } from '@src/utils/constant'

module.exports = (sequelize, DataTypes) => {
  const Currency = sequelize.define('Currency', {
    currencyId: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      default: true
    },
    type: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: TYPE.FIAT_ID
    },
    code: {
      type: DataTypes.STRING,
      allowNull: false
    },
    isPrimary: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    exchangeRate: {
      type: DataTypes.DECIMAL,
      allowNull: false
    },
    symbol: {
      type: DataTypes.STRING(255),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'currencies',
    schema: 'public',
    timestamps: true,
    underscored: true
  })
  Currency.associate = function (model) {
    Currency.hasMany(model.Wallet, {
      sourceKey: 'currencyId',
      foreignKey: 'currencyId'
    })
  }

  return Currency
}
