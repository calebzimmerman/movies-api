export {};
declare global {
  namespace Express {
    export interface Response {
      success: (body: any) => void;
      paginatedSuccess: (body: any, page: number, pageCount: number, totalPages: number) => void;
      badRequest: (message: string) => void;
      resourceNotFound: (message: string) => void;
      unexpectedError: () => void;
    }
  }
}
