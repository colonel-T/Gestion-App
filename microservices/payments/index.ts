import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import paymentsRouter from './routes/payments';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/payments', paymentsRouter);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Payments service running on port ${PORT}`));