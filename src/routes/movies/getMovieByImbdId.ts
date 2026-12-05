import { Request, Response} from 'express';
import { getMovieDetails } from '../../services/movies.service';

export const handler = async (request: Request, response: Response) => {
  try {
    const imbdId = request.params.id as string;

    const movie = getMovieDetails(imbdId);

    if (!movie) {
      return response.resourceNotFound(`Movie with imbd ID: ${imbdId} doesn't exist.`);
    }

    return response.success(movie);

  } catch (error) {
    console.error('Error fetching movie details:', error);
    return response.unexpectedError();
  }
};
