CREATE SEQUENCE "usuario$usuario_id_usuario_mxseq" AS BIGINT START WITH 1;
ALTER TABLE "usuario$usuario" ADD "id_usuario" BIGINT NULL;
UPDATE "usuario$usuario" SET "id_usuario" = NEXT VALUE FOR "usuario$usuario_id_usuario_mxseq";
INSERT INTO "mendixsystem$attribute" ("id", "entity_id", "attribute_name", "column_name", "type", "length", "default_value", "is_auto_number") VALUES ('aee8c714-bb08-4d41-a9eb-7e732874d5ea', 'df519b92-0c38-4ee6-ad2e-fc0400debf58', 'id_usuario', 'id_usuario', 0, 0, '1', true);
INSERT INTO "mendixsystem$sequence" ("attribute_id", "name", "start_value", "current_value") VALUES ('aee8c714-bb08-4d41-a9eb-7e732874d5ea', 'usuario$usuario_id_usuario_mxseq', 1, 0);
UPDATE "mendixsystem$version" SET "versionnumber" = '4.2', "lastsyncdate" = '20260222 18:19:58';
