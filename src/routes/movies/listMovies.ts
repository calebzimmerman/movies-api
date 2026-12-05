import { Request, Response} from 'express';
import { z } from 'zod';
import { listMovies } from '../../services/movies.service';

const listMoviesSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  releaseYear: z.string().optional(),
  genre: z.string().optional(),
});

export const handler = async (request: Request, response: Response) => {
  try {
    const inputResult = listMoviesSchema.safeParse(request.query);

    if (inputResult.error) {
      return response.badRequest(inputResult.error.message);
    }

    const userInput = inputResult.data;

    const moviesResult = listMovies(userInput);

    return response.paginatedSuccess(moviesResult.movies, moviesResult.page, moviesResult.pageSize, moviesResult.totalPages);
  } catch (error) {
    console.error('Error fetching movies:', error);
    return response.unexpectedError();
  }
};
