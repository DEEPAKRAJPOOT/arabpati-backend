import fs from 'fs'
import path from 'path'
import pino from 'pino'
import config from '@src/configs/app.config'

// Define the log directory and create it if it does not exist
const logDir = 'logs'
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir)

// Pino transports for file and console output
const transports = [
  {
    target: 'pino/file',
    options: { destination: path.join(logDir, 'error.log'), level: 'error' }
  },
  {
    target: 'pino/file',
    options: { destination: path.join(logDir, 'combined.log') }
  },
  {
    target: 'pino-pretty',
    options: { colorize: true, level: config.get('log_level') || 'info' }
  }
]

// Create the logger with options
const logger = pino({
  level: config.get('log_level') || 'info',
  timestamp: () => `,"timestamp":"${new Date().toISOString()}"`,
  transport: {
    targets: transports
  },
  base: {
    appName: config.get('app.name'),
    pid: process.pid
  }
})

export class Logger {
  /**
   * Info-level log
   * @param {string} logTitle - The log title
   * @param {Object} [argHash={}] - Additional log data
   */
  static info(logTitle, argHash = {}) {
    this.log('info', logTitle, argHash)
  }

  /**
   * Debug-level log
   * @param {string} logTitle - The log title
   * @param {Object} [argHash={}] - Additional log data
   */
  static debug(logTitle, argHash = {}) {
    this.log('debug', logTitle, argHash)
  }

  /**
   * Error-level log
   * @param {string} logTitle - The log title
   * @param {Object} [argHash={}] - Additional log data
   */
  static error(logTitle, argHash = {}) {
    this.log('error', logTitle, argHash)
  }

  /**
   * Custom log type handler
   * @param {string} type - The log type (e.g., info, debug, error)
   * @param {string} logTitle - The log title
   * @param {Object} [argHash={}] - Additional log data
   */
  static custom(type, logTitle, argHash = {}) {
    this.log(type, logTitle, argHash)
  }

  /**
   * Main log method to construct and log messages
   * @param {string} logType - The log level/type
   * @param {string} logTitle - The title or main message of the log
   * @param {Object} argHash - Additional context for the log message
   */
  static log(logType, logTitle, argHash = {}) {
    const logMessage = this.buildMessage(logTitle, argHash)
    this.writeToLog(logType, logMessage, argHash)
  }

  /**
   * Builds the log message object with structured data
   * @param {string} logTitle - The main title or message
   * @param {Object} logAttrs - Additional logging attributes
   * @returns {Object} - Structured log message
   */
  static buildMessage(logTitle, logAttrs) {
    return {
      logTitle,
      ...(logAttrs.klass ? { class: logAttrs.klass.name } : {}),
      ...(logAttrs.message ? { message: logAttrs.message } : {}),
      ...(logAttrs.context ? { context: logAttrs.context } : {}),
      ...(logAttrs.metadata ? { metadata: logAttrs.metadata } : {}),
      ...(logAttrs.exception ? { exceptionBacktrace: logAttrs.exception.stack } : {}),
      ...(logAttrs.fault ? { fault: logAttrs.fault } : {})
    }
  }

  /**
   * Writes the log message to Pino based on the log level and any special wrappers
   * @param {string} logType - The log level/type
   * @param {Object} logMessage - The structured log message
   * @param {Object} argHash - Additional context for special logging cases
   */
  static writeToLog(logType, logMessage, argHash) {
    if (argHash && ['start', 'around'].includes(argHash.wrap)) {
      logger[logType](this.generateWrapStr(logMessage.logTitle, 'START', argHash.extraData))
    } else if (argHash && ['end', 'around'].includes(argHash.wrap)) {
      logger[logType](this.generateWrapStr(logMessage.logTitle, 'END', argHash.extraData))
    } else {
      logger[logType](logMessage)
    }
  }

  /**
   * Generates a formatted start or end message for wrapped log entries
   * @param {string} logTitle - The main title of the log
   * @param {string} separatorType - Either "START" or "END"
   * @param {string} [extraData] - Optional additional data to append
   * @returns {string} - Formatted wrap message
   */
  static generateWrapStr(logTitle, separatorType, extraData) {
    return `${separatorType}${'-'.repeat(5)}${logTitle.toUpperCase()}${'-'.repeat(5)}${
      extraData ? `${extraData}${'-'.repeat(5)}` : ''
    }${separatorType}`
  }
}
