import { findMovieByImbdId, findMovies, Movie } from "../repositories/movies.repository";
import { findRatings, Rating } from "../repositories/ratings.repository";

interface MoviesFilters {
  page?: number
  releaseYear?: string
  genre?: string
}

type MovieDetails = Pick<Movie, 'imdbId' | 'title' | 'overview' | 'releaseDate' | 'budget' | 'runtime' | 'genres' | 'language' | 'productionCompanies'> & {
  averageRating: number | null
};

type MovieSummary = Pick<Movie, 'imdbId' | 'title' | 'genres' | 'releaseDate' | 'budget'>;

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

const getAverageRating = (ratings: Rating[]) => {
  if (ratings.length === 0) {
    return null;
  }
  const sum = ratings.reduce((sum, rating) => sum + rating.rating, 0);
  const average = sum / ratings.length;
  return Math.round(average * 10) / 10; // Match the precision of individual ratings
}

export const getMovieSummaries = (filters: MoviesFilters) => {
  const page = filters.page || 1;
  const { limit, offset } = getLimitAndoffSet(page, PAGE_SIZE);
  const moviesResult = findMovies({
    genre: filters.genre,
    releaseYear: filters.releaseYear
  }, offset, limit);
  const movieSummaries: MovieSummary[] = moviesResult.movies.map(({imdbId, title, genres, releaseDate, budget}) => ({imdbId, title, genres, releaseDate, budget}));
  return {
    page,
    pageSize: PAGE_SIZE,
    totalPages: getTotalPages(moviesResult.totalCount),
    movies: movieSummaries
  };
}

export const getMovieDetails = (imbdId: string): MovieDetails | null => {
  const movie = findMovieByImbdId(imbdId);
  if (!movie) {
    return null;
  }

  const ratingsResult = findRatings({ movieId: movie.movieId }, 0, -1);
  const averageRating = getAverageRating(ratingsResult.ratings);

  return {
    imdbId: movie.imdbId,
    title: movie.title,
    overview: movie.overview,
    releaseDate: movie.releaseDate,
    budget: movie.budget,
    runtime: movie.runtime,
    averageRating,
    genres: movie.genres,
    language: movie.language,
    productionCompanies: movie.productionCompanies
  };
}