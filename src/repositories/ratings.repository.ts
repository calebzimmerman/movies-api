import { SQLInputValue } from 'node:sqlite';

import { db } from './ratingsDb';

interface RatingsFilter {
  movieId?: string
}

export interface Rating {
  rating: number
}

export const findRatings = (filters: RatingsFilter, offset: number, limit: number) => {
  const conditions: string[] = [];
  const params: SQLInputValue[] = [];

  if (filters.movieId) {
    conditions.push("movieId = ?");
    params.push(filters.movieId);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const countQuery = db.prepare(`
  SELECT COUNT(1) AS total
  FROM ratings
  ${whereClause}
  `);
  const countResult = countQuery.get(...params) as { total: number } | undefined;
  const totalCount = countResult?.total || 0;

  const limitOffset = `LIMIT ? OFFSET ?`;
  params.push(BigInt(limit));
  params.push(BigInt(offset));

  const query = db.prepare(`
    SELECT *
    FROM ratings
    ${whereClause}
    ORDER BY movieId DESC
    ${limitOffset};
  `);

  const result = query.all(...params) as unknown as Rating[];

  return { ratings: result, totalCount};
}
