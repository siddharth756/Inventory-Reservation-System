import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import routes from './routes/index.js';

import {
  swaggerUi,
  swaggerDocument
} from './swagger/swagger.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Inventory Reservation API Running'
  });
});

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument)
);

app.use('/api', routes);

export default app;