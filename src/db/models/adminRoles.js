'use strict'
module.exports = (sequelize, DataTypes) => {
  const AdminRole = sequelize.define('AdminRole', {
    adminRoleId: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    abbr: {
      type: DataTypes.STRING,
      allowNull: true
    },
    level: {
      type: DataTypes.SMALLINT,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'admin_roles',
    schema: 'public',
    timestamps: true,
    underscored: true
  })
  AdminRole.associate = function (models) {
    AdminRole.hasMany(models.AdminUser, {
      foreignKey: 'adminRoleId'
    })
  }
  return AdminRole
}
