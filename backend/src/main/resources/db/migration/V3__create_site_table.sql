CREATE TABLE sites
(
    id BIGSERIAL PRIMARY KEY,

    company_id BIGINT NOT NULL,

    site_name VARCHAR(150) NOT NULL,

    client_name VARCHAR(150) NOT NULL,

    site_type VARCHAR(50) NOT NULL,

    address VARCHAR(255) NOT NULL,

    city VARCHAR(100) NOT NULL,

    state VARCHAR(100) NOT NULL,

    country VARCHAR(100) NOT NULL DEFAULT 'India',

    start_date DATE NOT NULL,

    expected_completion_date DATE,

    description TEXT,

    status VARCHAR(50) NOT NULL,

    created_at TIMESTAMP NOT NULL,

    updated_at TIMESTAMP,

    CONSTRAINT fk_site_company
        FOREIGN KEY (company_id)
            REFERENCES companies(id)
);