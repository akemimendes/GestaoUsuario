ALTER TABLE "usuario$usuario" DROP COLUMN "id_usuario";
DROP SEQUENCE "usuario$usuario_id_usuario_mxseq";
DELETE FROM "mendixsystem$sequence"  WHERE "attribute_id" = 'aee8c714-bb08-4d41-a9eb-7e732874d5ea';
DELETE FROM "mendixsystem$attribute"  WHERE "id" = 'aee8c714-bb08-4d41-a9eb-7e732874d5ea';
DELETE FROM "mendixsystem$sequence"  WHERE "attribute_id" = 'aee8c714-bb08-4d41-a9eb-7e732874d5ea';
UPDATE "mendixsystem$version" SET "versionnumber" = '4.2', "lastsyncdate" = '20260222 18:53:16';
