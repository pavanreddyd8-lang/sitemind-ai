import { useNavigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";

import DashboardLayout from "../../layouts/DashboardLayout";
import EmptyState from "../../components/common/EmptyState";
import SiteGrid from "../../components/dashboard/SiteGrid";
import { useSites } from "../../hooks/useSites";

function DashboardPage() {

    const navigate = useNavigate();

    const {
        data: sites,
        isLoading,
        isError
    } = useSites();

    return (

        <DashboardLayout>

            {/* Header */}

            <div className="flex items-center justify-between mb-8">

                <div>

                    <h1 className="text-3xl font-bold">
                        Dashboard
                    </h1>

                    <p className="text-gray-500">
                        Welcome back! Manage your construction sites.
                    </p>

                </div>

                <button
                    onClick={() => navigate("/sites/new")}
                    className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 rounded-xl"
                >
                    + Add Site
                </button>

            </div>

            {/* Content */}

            {isLoading && (
                <div className="flex justify-center py-20">
                    <CircularProgress />
                </div>
            )}

            {isError && (
                <div className="text-center text-red-500 py-20">
                    Failed to load construction sites.
                </div>
            )}

            {!isLoading && !isError && (
                <>
                    {!sites || sites.length === 0 ? (

                        <EmptyState
                            title="No construction sites"
                            description="Create your first construction site to start monitoring workers, AI insights and project progress."
                            buttonText="Create First Site"
                            onClick={() => navigate("/sites/new")}
                        />

                    ) : (

                        <SiteGrid sites={sites} />
                    )}
                </>
            )}

        </DashboardLayout>

    );

}

export default DashboardPage;