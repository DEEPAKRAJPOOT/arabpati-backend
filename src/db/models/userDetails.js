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
    loyaltyPoints: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0
    },
    referralPercentage: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    affliatePercentage: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    disabledAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    disabledByType: {
      type: DataTypes.STRING,
      allowNull: true
    },
    disabledById: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    disableReason: {
      type: DataTypes.STRING,
      allowNull: true
    },
    defaultDisableReason: {
      type: DataTypes.STRING,
      allowNull: true
    },
    newPasswordKey: {
      type: DataTypes.STRING,
      allowNull: true
    },
    newPasswordRequested: {
      type: DataTypes.DATE,
      allowNull: true
    },
    documentLabels: {
      type: DataTypes.JSONB,
      allowNull: true
    },
    requestedDocuments: {
      type: DataTypes.JSONB,
      allowNull: true
    },
    tags: {
      type: DataTypes.JSONB,
      allowNull: true
    },
    bannerText: {
      type: DataTypes.JSONB,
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
