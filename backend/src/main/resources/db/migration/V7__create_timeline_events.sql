CREATE TABLE timeline_events (

                                 id BIGSERIAL PRIMARY KEY,

                                 site_id BIGINT NOT NULL,

                                 stage VARCHAR(100),

                                 activity VARCHAR(255),

                                 progress INTEGER,

                                 summary TEXT,

                                 workers INTEGER,

                                 equipment TEXT,

                                 materials TEXT,

                                 risks TEXT,

                                 created_at TIMESTAMP NOT NULL

);