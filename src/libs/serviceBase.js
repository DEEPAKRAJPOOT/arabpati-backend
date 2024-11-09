import _ from 'lodash'
import { AppError } from "@src/errors/app.error"
import { Errors } from "@src/errors/errorCodes"
import { Logger } from './logger'
import dayjs from "dayjs"

/**
 * @class BusinessLogicBase
 * Base class for services handling business logic with centralized logging and error management.
 * @property {Object} args - Input parameters for the service.
 * @property {Object} context - Context data (e.g., user session info).
 * @property {Object} dbTransaction - Database transaction instance.
 */
export class BusinessLogicBase {
  args         // Input parameters
  context      // Context data (e.g., user session info)

  /**
   * Main method to control the execution flow of the service.
   * @param {Object} args - Input parameters.
   * @param {Object} context - Contextual data.
   * @returns {Promise<*>} - Result of the service execution, if successful.
   */
  static async execute (args = {}, context = {}) {
    this.args = args
    this.context = context
    /** @type {import("sequelize").TransactionOptions} */
    this.dbTransaction = context.sequelizeTransaction
    const startTime = dayjs()
    const serviceName = this.name.toUpperCase()

    try {
      Logger.info(`------------ ${serviceName} STARTED ------------`)
      const result = await this.run()
      Logger.info(`------------ ${serviceName} COMPLETED IN ${dayjs().diff(startTime)}ms ------------`)
      return result
    } catch (error) {
      console.log(error)
      await this.handleError(error)
    }
  }

  /**
   * Abstract method for implementing service-specific logic.
   * Must be overridden by subclasses.
   * @returns {Promise<*>} - Result of the service logic.
   */
  static async run () {
    throw new Error('Run method not implemented')
  }

  /**
   * Centralized error handling with optional transaction rollback.
   * @param {Error} error - The error thrown during execution.
   */
  static async handleError (error) {
    const serviceName = this.name
    Logger.error(`[${serviceName}] Error: ${error.message}`)

    if (this.dbTransaction) {
      try {
        await this.dbTransaction.rollback()
        Logger.error(`[${serviceName}] Transaction rolled back`)
      } catch (rollbackError) {
        Logger.error(`[${serviceName}] Rollback failed: ${rollbackError.message}`)
      }
    }

    if (error instanceof AppError) {
      throw error
    }

    throw new AppError({ ...Errors.INTERNAL_ERROR, message: error.message, stack: error.stack })
  }
}

export default BusinessLogicBase
