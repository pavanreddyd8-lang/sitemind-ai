import { Tab, Tabs } from "@mui/material";

const tabs = [

    "Overview",

    "AI",

    "Timeline",

    "Cameras",

    "Workers",

    "Attendance",

    "Documents",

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