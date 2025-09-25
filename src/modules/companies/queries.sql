/* @name InsertCompany */
INSERT INTO companies (name, api_token)
VALUES (:name!, :apiToken!)
RETURNING id, name, api_token as "apiToken", created_at as "createdAt", updated_at as "updatedAt";

/* @name GetCompanyByToken */
SELECT id, name, api_token as "apiToken", created_at as "createdAt", updated_at as "updatedAt"
FROM companies
WHERE api_token = :token!
LIMIT 1;

/* @name InsertFleet */
INSERT INTO fleets (company_id, name)
VALUES (:companyId!, :name!)
RETURNING id, company_id as "companyId", name, created_at as "createdAt", updated_at as "updatedAt";

/* @name GetFleetsByCompany */
SELECT id, company_id as "companyId", name, created_at as "createdAt", updated_at as "updatedAt"
FROM fleets
WHERE company_id = :companyId!
ORDER BY name;

/* @name InsertGroup */
INSERT INTO groups (fleet_id, name)
VALUES (:fleetId!, :name!)
RETURNING id, fleet_id as "fleetId", name, created_at as "createdAt", updated_at as "updatedAt";

/* @name GetGroupsByCompany */
SELECT g.id, g.fleet_id as "fleetId", g.name, g.created_at as "createdAt", g.updated_at as "updatedAt",
       f.name as "fleetName", c.name as "companyName"
FROM groups g
JOIN fleets f ON g.fleet_id = f.id
JOIN companies c ON f.company_id = c.id
WHERE f.company_id = :companyId!
ORDER BY f.name, g.name;


