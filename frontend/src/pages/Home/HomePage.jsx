import DashboardLayout from "../../layouts/DashboardLayout";
import WelcomeCard from "../../components/home/WelcomeCard";
import SetupProgress from "../../components/home/SetupProgress";
import SetupStep from "../../components/home/SetupStep";
import GettingStartedCard from "../../components/home/GettingStartedCard";
import AddSiteCTA from "../../components/home/AddSiteCTA";

function HomePage() {
    return (
        <DashboardLayout>

            <WelcomeCard />

            <GettingStartedCard>

                <SetupProgress
                    completed={1}
                    total={4}
                />

                <SetupStep
                    completed
                    title="Company Account Created"
                    description="Your organization is ready."
                />

                <SetupStep
                    title="Add Site"
                    description="Create your first construction site."
                />

                <SetupStep
                    title="Set Up Site Monitoring"
                    description="Choose how SiteMind AI receives updates."
                />

                <SetupStep
                    title="Invite Team Members"
                    description="Collaborate with your team."
                />

            </GettingStartedCard>
            <AddSiteCTA />

        </DashboardLayout>
    );
}

export default HomePage;