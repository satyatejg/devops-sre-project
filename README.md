# Node.js DevOps & SRE Take-Home

A small Node.js HTTP service packaged using Docker
and Docker Compose.

## Requirements

- Docker
- Docker Compose

## Start the application

Run:

```bash
docker compose up --build -d
```

The application will be available at:

http://localhost:3000

## Available endpoints

| Endpoint | Description |
|---|---|
| / | Application homepage |
| /health | Health status |
| /api/info | Application information |

## Check application health

```bash
curl http://localhost:3000/health
```

## Check container status

```bash
docker compose ps
```

## View application logs

```bash
docker compose logs -f app
```

## Stop the application

```bash
docker compose down
```

## Run tests

Install dependencies:

```bash
npm ci
```

Run tests:

```bash
npm test
```

## Reliability features

- Docker health checks
- Automatic container restart policy
- Graceful shutdown handling
- Non-root container execution
- Automated endpoint tests

