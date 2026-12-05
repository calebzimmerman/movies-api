import { findMovieByImbdId, findMovies } from "../repositories/movies.repository";
import { findRatings } from "../repositories/ratings.repository";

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

const getAverageRating = (ratings: any[]) => {
  if (ratings.length === 0) {
    return null;
  }
  const sum = ratings.reduce((sum, rating) => sum + rating.rating, 0);
  const average = sum / ratings.length;
  return Math.round(average * 10) / 10; // Match the precision of individual ratings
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

export const getMovieDetails = (imbdId: string) => {
  const movie = findMovieByImbdId(imbdId);
  const ratingsResult = findRatings({ movieId: movie.movieId as string }, 0, -1);

  const averageRating = getAverageRating(ratingsResult.ratings);
  movie.averageRating = averageRating;
  return {
    imbdId: movie.imbdId,
    title: movie.title,
    description: movie.description,
    releaseDate: movie.releaseDate,
    budget: movie.budget,
    runtime: movie.runtime,
    averageRating,
    genres: movie.genres,
    language: movie.language,
    productionCompanies: movie.productionCompanies
  };
}