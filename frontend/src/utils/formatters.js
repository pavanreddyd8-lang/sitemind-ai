export function formatConstructionType(value) {

    switch (value) {

        case "NEW_CONSTRUCTION":
            return "New Construction";

        case "EXISTING_CONSTRUCTION":
            return "Existing Construction";

        default:
            return "-";
    }

}

export function formatSiteType(value) {

    switch (value) {

        case "RESIDENTIAL":
            return "Residential";

        case "COMMERCIAL":
            return "Commercial Building";

        case "INDUSTRIAL":
            return "Industrial";

        case "INFRASTRUCTURE":
            return "Infrastructure Project";

        default:
            return "-";
    }

}

export function formatCctvOption(value) {

    switch (value) {

        case "EXISTING":
            return "Use Existing Cameras";

        case "PLAN":
            return "Plan New Cameras";

        case "LATER":
            return "Configure Later";

        default:
            return "-";
    }

}

export function formatDate(value) {

    if (!value) {
        return "-";
    }

    return new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

}