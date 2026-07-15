const QUERY_KEYS = {

    sites: ["sites"],

    site: (siteId) => ["site", siteId],

    siteCameras: (siteId) => ["site-cameras", siteId],

    workers: (siteId) => ["site-workers", siteId],

    attendance: (siteId) => ["site-attendance", siteId]

};

export default QUERY_KEYS;