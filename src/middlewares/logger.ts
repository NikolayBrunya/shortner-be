import winston from 'winston';
import expressWinston from 'express-winston';
import 'winston-daily-rotate-file';

export const requestLogger = expressWinston.logger({
  transports: [
    /*
    new winston.transports.Console({ format: winston.format.simple() }), // вывод в консоль простой формат для разработки
    new winston.transports.File({
      // для продакшена в файлах
      filename: 'requests.log',
    }),*/
    new winston.transports.DailyRotateFile({
        filename: 'request-%DATE%.log',
        datePattern: 'YYYY-MM-DD-HH'
    })
  ],
  format: winston.format.json(),
});

export const errorLogger = expressWinston.errorLogger({
    
  transports: [
    /*
    new winston.transports.File({
      // для продакшена в файлах
      filename: 'errors.log',
    }),*/
        new winston.transports.DailyRotateFile({
        filename: 'error-%DATE%.log',
        datePattern: 'YYYY-MM-DD-HH'
    })
  ],
  
  format: winston.format.json(),
});
