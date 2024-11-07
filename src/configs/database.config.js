import config from './app.config'

const commonSetting = {
  database: config.get('sequelize.name'),
  replication: {
    read: {
      username: config.get('sequelize.user'),
      password: config.get('sequelize.password'),
      host: config.get('sequelize.readHost'),
      port: config.get('sequelize.port')
    },
    write: {
      username: config.get('sequelize.user'),
      password: config.get('sequelize.password'),
      host: config.get('sequelize.writeHost'),
      port: config.get('sequelize.port')
    }
  },

  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    application_name: config.get('app.name'),
    // ssl: {
    //   require: true, // This will help you. But you will see nwe error
    //   rejectUnauthorized: false // This line will fix new error
    // }
  },
  define: {
    underscored: true,
    timestamps: true
  },
  pool: {
    max: 50,
    min: 0,
    idle: 5000,
    evict: 5000,
    acquire: 200000
  }
}

export const development = {
  ...commonSetting
}

export const staging = {
  ...commonSetting
}

export const production = {
  ...commonSetting
}
