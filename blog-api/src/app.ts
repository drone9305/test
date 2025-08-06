import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

import articleRoutes from './routes/article';




dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/articles', articleRoutes);



app.get('/', (_req, res) => {
  res.send('Personal Blog API is running ✅');
});

export default app;
