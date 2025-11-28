import express from 'express';
import cors from 'cors';
import questionRoutes from './src/routes/question.routes.js';
import errorHandler from './src/middleware/errorHandler.js';
import notFound from './src/middleware/notFound.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use('/api', questionRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
