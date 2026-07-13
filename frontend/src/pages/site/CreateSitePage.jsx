import DashboardLayout from "../../layouts/DashboardLayout";
import CreateSiteForm from "../../components/site/CreateSiteForm";

function CreateSitePage() {

    return (

        <DashboardLayout>

            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold">
                    Add Construction Site
                </h1>

                <p className="text-gray-500 mt-2">
                    Set up your construction site to start tracking workers,
                    progress and AI insights.
                </p>

                <CreateSiteForm />

            </div>

        </DashboardLayout>

    );

}

export default CreateSitePage;