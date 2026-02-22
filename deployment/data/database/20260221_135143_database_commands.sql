CREATE INDEX "idx_usuario$usuario_email_asc" ON "usuario$usuario" ("email" ASC,"id" ASC);
INSERT INTO "mendixsystem$index" ("id", "table_id", "index_name") VALUES ('13d9b996-98f2-46a0-95f9-9568e00fe493', 'df519b92-0c38-4ee6-ad2e-fc0400debf58', 'idx_usuario$usuario_email_asc');
INSERT INTO "mendixsystem$index_column" ("index_id", "column_id", "sort_order", "ordinal") VALUES ('13d9b996-98f2-46a0-95f9-9568e00fe493', '8a2476c7-0909-4780-9227-b55447fa1d0f', false, 0);
UPDATE "mendixsystem$version" SET "versionnumber" = '4.2', "lastsyncdate" = '20260221 16:51:42';
