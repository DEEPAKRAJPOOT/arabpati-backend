'use strict'

module.exports = function (sequelize, DataTypes) {
  const UserDepositAddress = sequelize.define('UserDepositAddress', {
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
    address: {
      type: DataTypes.STRING,
      allowNull: false
    },
    currencyCode: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'user_deposit_address',
    schema: 'public',
    timestamps: true,
    underscored: true
  })

  UserDepositAddress.associate = function (model) {
    UserDepositAddress.belongsTo(model.User, { foreignKey: 'userId' })
  }

  return UserDepositAddress
}
