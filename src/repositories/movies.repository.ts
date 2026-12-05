import { SQLInputValue } from 'node:sqlite';

import { db } from './moviesDb';

interface MovieFilters {
  releaseYear?: string
  genre?: string
}

export const findMovies = (filters: MovieFilters, offset: number, limit: number) => {
  const conditions: string[] = [];
  const params: SQLInputValue[] = [];

  if (filters.releaseYear) {
    conditions.push("strftime('%Y', releaseDate) = ?");
    params.push(filters.releaseYear);
  }

  if (filters.genre) {
    conditions.push(`
      EXISTS (
        SELECT 1
        FROM json_each(main.movies.genres)
        WHERE value ->> '$.name' = ?
      )
    `);
    params.push(filters.genre);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const countQuery = db.prepare(`
  SELECT COUNT(1) AS total
  FROM movies
  ${whereClause}
  `);
  const countResult = countQuery.get(...params) as { total: number } | undefined;
  const totalCount = countResult?.total || 0;

  const limitOffset = `LIMIT ? OFFSET ?`;
  params.push(BigInt(limit));
  params.push(BigInt(offset));


  const query = db.prepare(`
    SELECT *
    FROM movies
    ${whereClause}
    ORDER BY releaseDate DESC
    ${limitOffset};
  `);

  const result = query.all(...params);

  return { movies: result, totalCount};
}

export const findMovieByImbdId = (imbdId: string) => {
  const query = db.prepare(`
    SELECT *
    FROM movies
    WHERE imdbId = ?
  `);

  const result = query.all(imbdId);

  return result[0];
}