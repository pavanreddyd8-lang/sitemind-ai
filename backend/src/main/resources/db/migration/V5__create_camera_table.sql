CREATE TABLE cameras
(
    id BIGSERIAL PRIMARY KEY,

    site_id BIGINT NOT NULL,

    camera_code VARCHAR(30) NOT NULL UNIQUE,

    display_name VARCHAR(150) NOT NULL,

    camera_type VARCHAR(50) NOT NULL,

    status VARCHAR(50) NOT NULL,

    zone VARCHAR(150),

    location VARCHAR(200),

    installation_date DATE,

    notes TEXT,

    created_at TIMESTAMP NOT NULL,

    updated_at TIMESTAMP,

    CONSTRAINT fk_camera_site
        FOREIGN KEY (site_id)
            REFERENCES sites(id)
);