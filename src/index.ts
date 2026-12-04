import express, { Request, Response } from 'express';

import registerResponses from './middleware/registerResponses';
import {handler as listMoviesHandler} from './routes/movies/listMovies';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

registerResponses(app);

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Server is running' });
});

app.get('/movies', listMoviesHandler);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});