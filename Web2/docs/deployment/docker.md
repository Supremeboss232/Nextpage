Docker:
- Build: docker build -t interest-yield-pro .
- Run: docker run -p 3000:3000 --env-file .env interest-yield-pro
- Use docker-compose for local Postgres & Redis.
