ALTER TABLE sites
    ADD COLUMN construction_type VARCHAR(50);

ALTER TABLE sites
    ADD COLUMN estimated_workers INTEGER;

ALTER TABLE sites
    ADD COLUMN estimated_floors INTEGER;

ALTER TABLE sites
    ADD COLUMN construction_progress VARCHAR(50);