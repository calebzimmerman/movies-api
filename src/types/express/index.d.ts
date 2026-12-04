export {};
declare global {
  namespace Express {
    export interface Response {
      success: (body: any) => void;
      paginatedSuccess: (body: any, page: number, pageCount: number, totalCount: number) => void;
      badRequest: (message: string) => void;
      notFound: (message: string) => void;
      unexpectedError: () => void;
    }
  }
}
