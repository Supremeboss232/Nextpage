import winston from 'winston';

const { combine, timestamp, printf, errors } = winston.format;

const myFormat = printf(({ level, message, timestamp: ts, stack }) => {
  return `${ts} ${level}: ${stack || message}`;
});

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(timestamp(), errors({ stack: true }), myFormat),
  transports: [
    new winston.transports.Console()
  ]
});

export default logger;
