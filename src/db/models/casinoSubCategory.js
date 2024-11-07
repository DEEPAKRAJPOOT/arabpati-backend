'use strict'

module.exports = (sequelize, DataTypes) => {
  const CasinoSubCategory = sequelize.define('CasinoSubCategory', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    name: {
      type: DataTypes.JSONB,
      allowNull: false
    },
    casinoCategoryId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true
    },
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: true
    }
  },
    {
      sequelize,
      tableName: 'casino_categories',
      schema: 'public',
      timestamps: true,
      underscored: true
    })

  CasinoSubCategory.associate = function (models) {
    // CasinoSubCategory.belongsTo(models.CasinoCategory, {
    //   foreignKey: 'casinoCategoryId',
    //   onDelete: 'cascade'
    // })
    // CasinoSubCategory.hasMany(models.CasinoGame, { as: 'CasinoGames', foreignKey: 'casinoSubCategoryId', onDelete: 'cascade' })
    // CasinoSubCategory.hasMany(models.BonusParticipationGames, { foreignKey: 'subCategoryId', onDelete: 'cascade' })
  }

  return CasinoSubCategory
}
