import { Grid, Typography } from "@mui/material";
import ConstructionIcon from "@mui/icons-material/Construction";
import EngineeringIcon from "@mui/icons-material/Engineering";
import { useFormContext } from "react-hook-form";

import SelectionCard from "../../../../ui/SelectionCard";

function ConstructionTypeSection() {

    const { watch, setValue } = useFormContext();

    const constructionType = watch("constructionType");

    return (
        <>
            <Typography
                variant="h5"
                fontWeight={700}
                mb={3}
            >
                Construction Type
            </Typography>

            <Grid container spacing={3}>

                <Grid item xs={12} md={6}>

                    <SelectionCard
                        title="New Construction"
                        description="Starting from scratch."
                        icon={<ConstructionIcon fontSize="large" />}
                        selected={
                            constructionType === "NEW_CONSTRUCTION"
                        }
                        onClick={() =>
                            setValue(
                                "constructionType",
                                "NEW_CONSTRUCTION"
                            )
                        }
                    />

                </Grid>

                <Grid item xs={12} md={6}>

                    <SelectionCard
                        title="Existing Construction"
                        description="Already under construction."
                        icon={<EngineeringIcon fontSize="large" />}
                        selected={
                            constructionType === "EXISTING_CONSTRUCTION"
                        }
                        onClick={() =>
                            setValue(
                                "constructionType",
                                "EXISTING_CONSTRUCTION"
                            )
                        }
                    />

                </Grid>

            </Grid>
        </>
    );

}

export default ConstructionTypeSection;