ALTER TABLE "usuario$usuario" ALTER COLUMN "senha" SET DATA TYPE VARCHAR_IGNORECASE(2147483647);
UPDATE "mendixsystem$attribute" SET "entity_id" = 'df519b92-0c38-4ee6-ad2e-fc0400debf58', "attribute_name" = 'senha', "column_name" = 'senha', "type" = 30, "length" = 0, "default_value" = '', "is_auto_number" = false WHERE "id" = '0b58141f-1e1f-48b1-ab3c-98d77acd61a4';
UPDATE "mendixsystem$version" SET "versionnumber" = '4.2', "lastsyncdate" = '20260222 12:23:18';
