import { Tab, Tabs } from "@mui/material";

const tabs = [
    "Overview",
    "Cameras",
    "Workers",
    "Attendance",
    "Documents",
    "AI",
    "Reports",
    "Settings"
];

function WorkspaceTabs({ value, onChange }) {

    return (

        <Tabs
            value={value}
            onChange={(_, newValue) => onChange(newValue)}
            sx={{ mb: 4 }}
            variant="scrollable"
            scrollButtons="auto"
        >

            {tabs.map((tab) => (

                <Tab
                    key={tab}
                    label={tab}
                />

            ))}

        </Tabs>

    );

}

export default WorkspaceTabs;