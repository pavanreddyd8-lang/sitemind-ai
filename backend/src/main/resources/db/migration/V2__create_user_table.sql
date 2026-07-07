CREATE TABLE users (
                       id BIGSERIAL PRIMARY KEY,

                       full_name VARCHAR(100) NOT NULL,

                       email VARCHAR(100) NOT NULL UNIQUE,

                       phone VARCHAR(20) NOT NULL UNIQUE,

                       password VARCHAR(255) NOT NULL,

                       role VARCHAR(50) NOT NULL,

                       status VARCHAR(50) NOT NULL,

                       company_id BIGINT NOT NULL,

                       created_at TIMESTAMP NOT NULL,

                       updated_at TIMESTAMP,

                       created_by VARCHAR(100),

                       updated_by VARCHAR(100),

                       CONSTRAINT fk_user_company
                           FOREIGN KEY (company_id)
                               REFERENCES companies(id)
);