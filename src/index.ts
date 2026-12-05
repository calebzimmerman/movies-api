import express, { Request, Response } from 'express';

import registerResponses from './middleware/registerResponses';
import {handler as listMoviesHandler} from './routes/movies/listMovies';
import {handler as getMovieDetailsHandler} from './routes/movies/getMovieByImbdId';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

registerResponses(app);

app.get('/', (_req: Request, res: Response) => {
  res.json({ message: 'Server is running' });
});

app.get('/movies', listMoviesHandler);
app.get('/movies/:id', getMovieDetailsHandler);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});