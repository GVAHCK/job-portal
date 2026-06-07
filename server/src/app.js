import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { sanitizeRequest } from './middleware/sanitize.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';
import jobRoutes from './routes/jobRoutes.js';

const app = express();

app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false }));

const corsOptions = {
	origin: env.clientOrigin === '*' ? true : env.clientOrigin,
	credentials: true,
	methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
	exposedHeaders: ['Content-Range']
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use(express.json({ limit: '100kb' }));

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 300,
	standardHeaders: true,
	legacyHeaders: false,
	message: { success: false, message: 'Too many requests, please try later.' }
});

app.use(limiter);
app.use(sanitizeRequest);
app.use('/api/jobs', jobRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
