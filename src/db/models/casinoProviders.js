'use strict'

module.exports = (sequelize, DataTypes) => {
  const CasinoProvider = sequelize.define('CasinoProvider', {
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
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    thumbnailUrl: {
      type: DataTypes.STRING,
      allowNull: true
    },
    gameAggregatorId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
    {
      sequelize,
      tableName: 'casino_providers',
      schema: 'public',
      timestamps: true,
      underscored: true
    })

  CasinoProvider.associate = function (models) {
    CasinoProvider.belongsTo(models.CasinoGame, {
      as: 'casinoGames',
      foreignKey: 'id',
      targetKey: 'casinoProviderId',
      onDelete: 'cascade'
    })
    CasinoProvider.belongsTo(models.CasinoAggregator, { foreignKey: 'gameAggregatorId' })
  }

  return CasinoProvider
}
