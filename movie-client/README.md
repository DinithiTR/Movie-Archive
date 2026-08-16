# Movie Client

React frontend for the existing Spring Boot + MongoDB movie API in this repository.

## Requirements

- Node.js 20+ recommended
- Spring Boot backend running from the parent `movies` project
- MongoDB environment variables required by the backend: `MONGO_DATABASE`, `MONGO_USER`, `MONGO_PASSWORD`, `MONGO_CLUSTER`

## Installation

```sh
cd movie-client
npm install
```

## Development

Start the backend from the repository root:

```sh
./mvnw spring-boot:run
```

Start the frontend:

```sh
cd movie-client
npm run dev
```

The Vite dev server proxies `/api` requests to `http://localhost:8080`, so a local `.env` file is not required for normal development.

## Environment

For non-proxied environments, set:

```sh
VITE_API_BASE_URL=http://localhost:8080
```

See `.env.example`.

## Backend Integration

The frontend uses the backend routes implemented in the Spring Boot controllers:

- `GET /api/v1/movies`
- `GET /api/v1/movies/{imdbId}`
- `POST /api/v1/reviews`

Review creation sends:

```json
{
  "imdbId": "movie-imdb-id",
  "reviewBody": "Review text"
}
```

## Build

```sh
npm run build
```
