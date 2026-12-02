BEGIN;
DO $$ BEGIN
 IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='finance_kpi_work_links' AND column_name='kpi_objective_id') AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='finance_kpi_work_links' AND column_name='finance_kpi_id') THEN ALTER TABLE finance_kpi_work_links RENAME COLUMN kpi_objective_id TO finance_kpi_id; END IF;
 IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='finance_monthly_kpi_reviews' AND column_name='kpi_objective_id') AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='finance_monthly_kpi_reviews' AND column_name='finance_kpi_id') THEN ALTER TABLE finance_monthly_kpi_reviews RENAME COLUMN kpi_objective_id TO finance_kpi_id; END IF;
END $$;
ALTER TABLE finance_kpi_work_links DROP CONSTRAINT IF EXISTS finance_kpi_work_links_kpi_objective_id_fkey;
ALTER TABLE finance_monthly_kpi_reviews DROP CONSTRAINT IF EXISTS finance_monthly_kpi_reviews_kpi_objective_id_fkey;
ALTER TABLE finance_kpi_work_links DROP CONSTRAINT IF EXISTS finance_kpi_work_links_finance_kpi_id_fkey;
ALTER TABLE finance_monthly_kpi_reviews DROP CONSTRAINT IF EXISTS finance_monthly_kpi_reviews_finance_kpi_id_fkey;
ALTER TABLE finance_kpi_work_links ADD CONSTRAINT finance_kpi_work_links_finance_kpi_id_fkey FOREIGN KEY(finance_kpi_id) REFERENCES finance_kpis(id) ON DELETE SET NULL;
ALTER TABLE finance_monthly_kpi_reviews ADD CONSTRAINT finance_monthly_kpi_reviews_finance_kpi_id_fkey FOREIGN KEY(finance_kpi_id) REFERENCES finance_kpis(id) ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS ix_finance_kpi_work_links_finance_kpi_id ON finance_kpi_work_links(finance_kpi_id);
CREATE INDEX IF NOT EXISTS ix_finance_monthly_kpi_reviews_finance_kpi_id ON finance_monthly_kpi_reviews(finance_kpi_id);
COMMIT;
