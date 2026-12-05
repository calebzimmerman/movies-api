# Movies API

A movies REST API as part of a [coding assessment](assessment.md)

## Tech Stack

* **Runtime:** Node.js (v22+)
* **Framework:** Express
* **Language:** TypeScript
* **Database:** SQLite (`node:sqlite`)
* **Validation:** Zod

## Prerequisites

Make sure you have the following installed locally:

* [Node.js](https://nodejs.org) (v22.5.0 or higher)

## Getting Started

### 1. Clone the repository

### 2. Install dependencies

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

The API will be available at `http://localhost:3000`.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the development server with hot-reload |
| `npm run build` | Compiles TypeScript into the `dist/` directory |
| `npm start` | Runs the compiled production server |

## API Endpoints

### Health Check

* **`GET /`** — Returns server status

### Resource Name

| Method | Endpoint | Description | Query / Body Params |
| :--- | :--- | :--- | :--- |
| `GET` | `/movies` | Get a paginated list of movie summaries | `?page=1&releaseYear=2005&genre=Comedy` |
| `GET` | `/movies/:id` | Get full details for a single movie | `IMDb ID` (path param) |

#### Example Requests

```bash
# Get the first page of movie summaries without filters
curl -X GET "http://localhost:3000/movies"
```

```bash
# Get the second page of movie summaries without filters
curl -X GET "http://localhost:3000/movies?page=2"
```

```bash
# Get the second page of movie summaries filtered by Comedy genre
curl -X GET "http://localhost:3000/movies?genre=Comedy&page=2"
```

```bash
# Get the first page of movie summaries filtered by year released
curl -X GET "http://localhost:3000/movies?releaseYear=2005"
```

```bash
# Get the details of a movie where ratings exist
curl -X GET "http://localhost:3000/movies/tt0094721"
```

```bash
# Get the details of a movie where ratings don't exist
curl -X GET "http://localhost:3000/movies/tt1630029"
```
