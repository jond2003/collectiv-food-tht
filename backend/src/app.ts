import express from 'express';
import cors from 'cors';
import orderRoutes from './routes/order.routes';
import productRoutes from './routes/product.routes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));

app.use(express.json());

// Routes
app.use('/api/orders', orderRoutes);
app.use('/api/products', productRoutes);

// Global error handler
app.use(errorHandler);

export default app;
