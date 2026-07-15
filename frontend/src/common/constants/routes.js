const ROUTES = {

    LOGIN: "/login",

    REGISTER: "/register",

    DASHBOARD: "/dashboard",

    CREATE_SITE: "/sites/new",

    SITE_WORKSPACE: (siteId) => `/sites/${siteId}`

};

export default ROUTES;