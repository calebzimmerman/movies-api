import { Request, Response} from 'express';
import { z } from 'zod';

const listMoviesSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  yearReleased: z.string().optional(),
  genre: z.string().optional(),
});

export const handler = async (request: Request, response: Response) => {
  try {
    const inputResult = listMoviesSchema.safeParse(request.query);

    if (inputResult.error) {
      return response.badRequest(inputResult.error.message);
    }

    const userInput = inputResult.data;

    return response.success(userInput);
  } catch (error) {
    console.error('Error listing movies:', error);
    return response.unexpectedError();
  }
};
