export function mapWizardToCreateSiteRequest(values) {
    return {
        constructionType: values.constructionType,
        siteName: values.siteName,
        clientName: values.clientName,
        siteType: values.siteType,
        address: values.address,
        city: values.city,
        state: values.state,
        country: values.country,
        startDate: values.startDate,
        expectedCompletionDate: values.expectedCompletionDate,
        description: values.description
    };
}