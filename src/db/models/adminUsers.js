'use strict'

module.exports = (sequelize, DataTypes) => {
  const AdminUser = sequelize.define('AdminUser', {
    adminUserId: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    firstName: {
      type: DataTypes.STRING
    },
    lastName: {
      type: DataTypes.STRING
    },
    phone: {
      type: DataTypes.STRING
    },
    isPhoneVerified: {
      type: DataTypes.BOOLEAN,
      allowNull: true
    },
    adminRoleId: {
      type: DataTypes.INTEGER
    },
    parentType: {
      type: DataTypes.STRING,
      allowNull: true
    },
    parentId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    email: {
      type: DataTypes.STRING
    },
    password: {
      type: DataTypes.STRING,
      allowNull: true
    },
    resetPasswordToken: {
      type: DataTypes.STRING,
      allowNull: true
    },
    resetPasswordSentAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    adminUsername: {
      type: DataTypes.STRING
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: true
    },
    group: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    sequelize,
    underscored: true,
    tableName: 'admin_users',
    schema: 'public',
    timestamps: true
  })

  AdminUser.associate = models => {
    AdminUser.belongsTo(models.AdminRole, {
      foreignKey: 'adminRoleId'
    })
    AdminUser.hasOne(models.AdminUserPermission, {
      as: 'userPermission',
      foreignKey: 'adminUserId',
      onDelete: 'cascade'
    })
    // AdminUser.hasMany(models.AffiliateRequest, {
    //   foreignKey: 'actionId',
    //   as: 'actionAffiliateRequests',
    //   constraints: false
    // });
  }

  return AdminUser
}
