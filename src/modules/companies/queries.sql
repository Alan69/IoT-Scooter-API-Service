/* @name InsertCompany */
INSERT INTO companies (name, api_token)
VALUES (:name!, :apiToken!)
RETURNING id, name, api_token as "apiToken", created_at as "createdAt", updated_at as "updatedAt";

/* @name GetCompanyByToken */
SELECT id, name, api_token as "apiToken", created_at as "createdAt", updated_at as "updatedAt"
FROM companies
WHERE api_token = :token!
LIMIT 1;


