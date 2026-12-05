import { Express, Request, Response, NextFunction } from 'express';

const createSuccessResponse = (response?: any) => ({data: response});
const createErrorResponse = (response: any) => ({error: response});

const registerResponses = (app: Express) => {
  app.use((__req: Request, res: Response, next: NextFunction) => {
    res.success = (body: any) => res.status(200).send(createSuccessResponse(body));
    res.paginatedSuccess = (body: any, page: number, pageCount: number, totalPages: number) => res.status(200).send({
      data: body,
      page,
      pageCount,
      totalPages
    });
    res.badRequest = (message: string) => res.status(400).send(createErrorResponse(message));
    res.resourceNotFound = (message: string) => res.status(404).send(createErrorResponse(message));
    res.unexpectedError = () => res.status(500).send(createErrorResponse('Unexpected Application Error. This has been logged.'));

    next();
  });
};

export default registerResponses;
