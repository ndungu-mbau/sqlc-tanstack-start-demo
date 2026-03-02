-- name: FindAllUsers :many
SELECT * FROM users ORDER BY name;

-- name: FindUser :one
SELECT * FROM users WHERE id = $1;

-- name: InsertUser :one
INSERT INTO users (id, name, email)
VALUES (gen_random_uuid(), $1, $2) RETURNING *;
