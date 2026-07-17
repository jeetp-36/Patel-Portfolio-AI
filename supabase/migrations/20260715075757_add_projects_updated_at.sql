/*
# Add updated_at column and trigger to projects table

## Overview
The projects table was originally created without an updated_at column.
This migration adds the column and the auto-update trigger to match
the schema convention of all other tables.

## Changes
1. Adds `updated_at` (timestamptz, NOT NULL, DEFAULT now()) to projects.
2. Creates `trg_projects_updated_at` BEFORE UPDATE trigger using set_updated_at().
*/

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'projects' AND column_name = 'updated_at') THEN
    ALTER TABLE projects ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();
  END IF;
END $$;

DROP TRIGGER IF EXISTS trg_projects_updated_at ON projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
