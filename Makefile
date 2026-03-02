# Makefile for managing postgres container and applying schema

# container configuration (mirrors docker-compose.yaml)
DB_CONTAINER ?= postgres_db
DB_USER ?= postgres
DB_PASSWORD ?= password
DB_NAME ?= postgres

# path to SQL schema file
SCHEMA_FILE ?= src/db/schema.sql

.PHONY: up down restart migrate psql status

up:
	docker-compose up -d

# stop and remove containers
down:
	docker-compose down

restart: down up

# applies the schema file into the database; idempotent if SQL contains IF NOT EXISTS
migrate: up
	@echo "applying schema to $(DB_CONTAINER)..."
	docker exec -i $(DB_CONTAINER) psql -U $(DB_USER) -d $(DB_NAME) < $(SCHEMA_FILE)

# open a psql shell inside container
psql: up
	docker exec -it $(DB_CONTAINER) psql -U $(DB_USER) -d $(DB_NAME)

# check container health & tables
status: up
	docker-compose ps
	docker exec $(DB_CONTAINER) psql -U $(DB_USER) -d $(DB_NAME) -c "\dt"
