import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import { errorHandler } from './middlewares/error-handler';
import authMiddleware from './middlewares/auth';
import shortnerRouter from './shortner/shortner.router';
import userRouter from './users/user.router'
import cookieParser from 'cookie-parser';
import { requestLogger } from './middlewares/logger';
import { errorLogger } from 'express-winston';
import helmet from 'helmet';

const { PORT, MONGO_URL, FRONTEND_URL } = process.env;

const app = express();

app.disable('x-powered-by'); // отключения заголовка об информации о сервере

app.use(helmet({
  contentSecurityPolicy: false,
  xPoweredBy: false,
}))

app.use( cors({
  origin: FRONTEND_URL as string,
  credentials: true,
}));



app.use(express.json());
app.use(cookieParser());

app.use(requestLogger); // мидл лог отвечает за входящие запросы до роутинга

app.use(userRouter);
app.use(authMiddleware);
app.use(shortnerRouter);

app.use(errorLogger); // мидл лог отвечает за ошибки, до выхода

app.use(errorHandler);

const run = async () => {
  try {

    
    await mongoose.connect(MONGO_URL as string);
    console.log('MongoDB connected');
    

    app.listen(PORT, () => {
      console.log('Started on', PORT);
    });
  } catch (error) {
    console.error(error);
  }
};

run();
