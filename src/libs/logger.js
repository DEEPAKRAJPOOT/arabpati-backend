import fs from 'fs'
import path from 'path'
import winston from 'winston'
import config from '@src/configs/app.config'

const logDir = 'logs'
const { combine, timestamp, label, printf, colorize } = winston.format

// Create the log directory if it does not exist
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir)

const transports = [
  new winston.transports.File({ filename: path.join(logDir, 'error.log'), level: 'error', handleExceptions: true }),
  new winston.transports.File({ filename: path.join(logDir, 'combined.log'), handleExceptions: true })
]

// if (config.get('env') !== 'production') {
transports.push(new winston.transports.Console({
  handleExceptions: true
}))

const customFormat = printf(info => {
  let msg = `Process: ${process.pid} ${info.timestamp} [${info.label}] ${info.level}: `
  info = typeof info.message === 'object' ? info.message : info

  msg += info.logTitle ? `${info.logTitle}` : ''
  msg += info.message ? `${typeof info.message === 'object' ? JSON.stringify(info.message) : info.message} ` : ''
  msg += info.class ? `class: ${typeof info.class === 'object' ? info.class : info.class} ` : ''
  msg += info.context ? `context: ${typeof info.context === 'object' ? info.context : info.context} ` : ''
  msg += info.metadata ? `metadata: ${typeof info.metadata === 'object' ? info.metadata : info.metadata} ` : ''
  msg += info.exceptionBacktrace ? `exceptionBacktrace: ${typeof info.exceptionBacktrace === 'object' ? info.exceptionBacktrace : info.exceptionBacktrace} ` : ''
  msg += info.fault ? `fault: ${typeof info.fault === 'object' ? info.fault : info.fault} ` : ''
  return msg
})

const format = combine(
  colorize(),
  label({ label: config.get('app.name') }),
  timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.prettyPrint(),
  customFormat
)

const logger = winston.createLogger({ level: config.get('log_level') || 'info', transports, exitOnError: false, format })

export default class Logger {
  static info (logTitle, argHash = {}) {
    this.log('info', logTitle, argHash)
  }

  static debug (logTitle, argHash = {}) {
    this.log('debug', logTitle, argHash)
  }

  static error (logTitle, argHash = {}) {
    this.log('error', logTitle, argHash)
  }

  static custom (type, logTitle, argHash = {}) {
    const allArgs = { logTitle, argHash }
    const logMessage = this.buildMessage(allArgs)
    logger[type](logMessage)
  }

  static log (logType, logTitle, argHash) {
    const allArgs = { logTitle, ...argHash }
    const logMessage = this.buildMessage(allArgs)
    this.writeToLog(logType, logTitle, logMessage, argHash)
  }

  static writeToLog (logType, logTitle, logMessage, argHash) {
    if (argHash && ['start', 'around'].indexOf(argHash.wrap) !== -1) {
      logger[logType](this.generateWrapStr(logTitle, 'START', argHash.extraData))
    } else if (argHash && ['end', 'around'].indexOf(argHash.wrap) !== -1) {
      logger[logType](this.generateWrapStr(logTitle, 'END', argHash.extraData))
    } else logger[logType](logMessage)
  }

  static generateWrapStr (logTitle, separatorType, extraData) {
    return `${separatorType}${'-'.repeat(5)}${logTitle.toUpperCase()}${'-'.repeat(5)}${
      extraData ? `${extraData}${'-'.repeat(5)}` : ''
    }${separatorType}`
  }

  static buildMessage (logAttrs) {
    const msg = { logTitle: logAttrs.logTitle }
    if (logAttrs.klass) { msg.class = logAttrs.klass.name }
    if (logAttrs.message) { msg.message = logAttrs.message }
    if (logAttrs.context) { msg.context = logAttrs.context }
    if (logAttrs.metadata) { msg.metadata = logAttrs.metadata }
    if (logAttrs.exception) { msg.exceptionBacktrace = logAttrs.exception.stack }
    if (logAttrs.fault) { msg.fault = logAttrs.fault }

    return msg
  }
}
