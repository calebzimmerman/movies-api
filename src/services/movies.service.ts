import { findMovies } from "../repositories/movies.repository";

interface MoviesFilters {
  page?: number
  releaseYear?: string
  genre?: string
}

const PAGE_SIZE = 50;

const getLimitAndoffSet = (page: number, pageSize: number) => {
  const safePage = Math.max(1, Math.floor(Number(page) || 1));
  const limit = Math.max(1, Math.floor(Number(pageSize) || 10));
  const offset = (safePage - 1) * limit;

  return { limit, offset };
}

const getTotalPages = (totalCount: number) => {
  return Math.ceil(totalCount / PAGE_SIZE);
}

export const listMovies = (filters: MoviesFilters) => {
  const page = filters.page || 1;
  const { limit, offset } = getLimitAndoffSet(page, PAGE_SIZE);
  const moviesResult = findMovies({
    genre: filters.genre,
    releaseYear: filters.releaseYear
  }, offset, limit);
  const movies = moviesResult.movies.map(({imdbId, title, genres, releaseDate, budget}) => ({imdbId, title, genres, releaseDate, budget}));
  return {
    page,
    pageSize: PAGE_SIZE,
    totalPages: getTotalPages(moviesResult.totalCount),
    movies
  };
}