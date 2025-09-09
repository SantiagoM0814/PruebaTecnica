import express from 'express';
import cors from 'cors';

import userRouter from '../routers/user.router.js';
import moviesRouter from '../routers/movies.router.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.use('/api', userRouter);
app.use('/api', moviesRouter);

app.use((req, res, next) => {
    req.status(404).json({
        message: 'Endpoint losses'
    });
});

export default app;