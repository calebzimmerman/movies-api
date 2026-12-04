import { Request, Response} from 'express';

export const handler = async (request: Request, response: Response) => {
  try {
    return response.success('list movies');
  } catch (error) {
    console.error('Error listing movies:', error);
    return response.unexpectedError();
  }
};
