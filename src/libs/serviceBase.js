import { AppError } from '@src/errors/app.error'
import { Errors } from '@src/errors/errorCodes'
import dayjs from 'dayjs'
import { Logger } from './logger'

/**
 * @class BaseHandler
 * A generic base class for handling execution workflows with centralized logging and error management.
 * @property {Object} input - Input parameters for the handler.
 * @property {Object} context - Contextual data (e.g., user session, database transaction).
 * @property {Object} transaction - Database transaction instance.
 */
export class BaseHandler {
  input // Input parameters
  context // Contextual data (e.g., user session)
  transaction // Database transaction instance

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
    const handlerName = this.name.toUpperCase()

    Logger.info(`${handlerName} - Execution started`, { message: startTime })

    try {
      const result = await this.run()
      const duration = dayjs().diff(startTime)
      Logger.info(`${handlerName} - Execution completed in ${duration} ms`)
      return result
    } catch (error) {
      console.log(error)
      await this.handleError(error)
    }
  }

  /**
   * Placeholder method to be implemented by subclasses for specific business logic.
   * @returns {Promise<*>} - The result of the service logic.
   * @throws Will throw an error if not implemented by subclass.
   */
  static async run () {
    throw new Error('The run() method must be implemented in subclass')
  }

  /**
   * Centralized error handling with optional transaction rollback.
   * @param {Error} error - The error thrown during execution.
   */
  static async handleError (error) {
    const handlerName = this.name
    if (this.dbTransaction) {
      try {
        await this.dbTransaction.rollback()
        Logger.warn(`[${handlerName}] - Transaction rolled back successfully`)
      } catch (rollbackError) {
        Logger.error(`[${handlerName}] - Transaction rollback failed`, { rollbackError })
      }
    }

    if (error instanceof AppError) {
      console.log(error, "======AppErrorAppError")
      throw error
    }

    throw new AppError({ ...Errors.INTERNAL_ERROR, message: error.message, stack: error.stack })
  }
}

export default BaseHandler
