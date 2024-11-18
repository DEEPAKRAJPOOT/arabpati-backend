'use strict'

module.exports = function (sequelize, DataTypes) {
  const UserDetails = sequelize.define('UserDetails', {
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
    deviceType: {
      type: DataTypes.STRING,
      allowNull: true
    },
    address: {
      type: DataTypes.STRING,
      allowNull: true
    },
    state: {
      type: DataTypes.STRING,
      allowNull: true
    },
    selfExclusion: {
      type: DataTypes.DATE,
      allowNull: true
    },
    selfExclusionUpdatedAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    referralCode: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    referralPercentage: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    disableReason: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'user_details',
    schema: 'public',
    timestamps: true,
    underscored: true
  })

  UserDetails.associate = function (model) {
    UserDetails.belongsTo(model.User, {
      foreignKey: 'userId',
      constraints: false
    })
  }

  return UserDetails
}
