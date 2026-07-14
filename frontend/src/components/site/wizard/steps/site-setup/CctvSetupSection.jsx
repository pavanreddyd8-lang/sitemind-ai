import { Grid, Typography } from "@mui/material";
import VideocamIcon from "@mui/icons-material/Videocam";
import AddLocationAltIcon from "@mui/icons-material/AddLocationAlt";
import ScheduleIcon from "@mui/icons-material/Schedule";
import { useFormContext } from "react-hook-form";

import FormSection from "../../../../ui/FormSection";
import SelectionCard from "../../../../ui/SelectionCard";

function CctvSetupSection() {

    const { watch, setValue } = useFormContext();

    const option = watch("cctvOption");

    const selectOption = (value) => {

        setValue("cctvOption", value, {
            shouldDirty: true,
            shouldValidate: true
        });

    };

    return (

        <FormSection
            title="CCTV Setup"
            icon={<VideocamIcon color="primary" />}
        >

            <Typography
                color="text.secondary"
                mb={3}
            >
                How would you like to configure CCTV for this site?
            </Typography>

            <Grid container spacing={3}>

                <Grid item xs={12} md={4}>

                    <SelectionCard
                        title="Use Existing Cameras"
                        description="CCTV cameras are already installed."
                        icon={<VideocamIcon fontSize="large" />}
                        selected={option === "EXISTING"}
                        onClick={() => selectOption("EXISTING")}
                    />

                </Grid>

                <Grid item xs={12} md={4}>

                    <SelectionCard
                        title="Plan New Cameras"
                        description="Help me plan camera locations."
                        icon={<AddLocationAltIcon fontSize="large" />}
                        selected={option === "PLAN"}
                        onClick={() => selectOption("PLAN")}
                    />

                </Grid>

                <Grid item xs={12} md={4}>

                    <SelectionCard
                        title="Configure Later"
                        description="Skip camera setup for now."
                        icon={<ScheduleIcon fontSize="large" />}
                        selected={option === "LATER"}
                        onClick={() => selectOption("LATER")}
                    />

                </Grid>

            </Grid>

        </FormSection>

    );

}

export default CctvSetupSection;