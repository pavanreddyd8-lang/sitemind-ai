CREATE TABLE companies
(
    id BIGSERIAL PRIMARY KEY,

    company_name VARCHAR(150) NOT NULL,

    company_email VARCHAR(150) NOT NULL UNIQUE,

    phone VARCHAR(20),

    gst_number VARCHAR(15) UNIQUE,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMP NOT NULL,

    updated_at TIMESTAMP
);