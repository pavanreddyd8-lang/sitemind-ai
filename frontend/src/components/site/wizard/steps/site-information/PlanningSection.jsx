import { Grid } from "@mui/material";
import EngineeringIcon from "@mui/icons-material/Engineering";
import { Controller, useFormContext } from "react-hook-form";

import FormSection from "../../../../ui/FormSection";
import TextInput from "../../../../common/Input/TextInput";

function PlanningSection() {

    const {
        watch,
        control
    } = useFormContext();

    const constructionType = watch("constructionType");

    return (

        <FormSection
            title="Planning"
            icon={<EngineeringIcon color="primary" />}
        >

            <Grid container spacing={3}>

                {constructionType === "NEW_CONSTRUCTION" ? (

                    <>

                        <Grid item xs={12} md={6}>

                            <Controller
                                name="estimatedWorkers"
                                control={control}
                                render={({ field }) => (

                                    <TextInput
                                        {...field}
                                        type="number"
                                        label="Estimated Workers"
                                    />

                                )}
                            />

                        </Grid>

                        <Grid item xs={12} md={6}>

                            <Controller
                                name="estimatedFloors"
                                control={control}
                                render={({ field }) => (

                                    <TextInput
                                        {...field}
                                        type="number"
                                        label="Estimated Floors"
                                    />

                                )}
                            />

                        </Grid>

                    </>

                ) : (

                    <Grid item xs={12}>

                        <Controller
                            name="constructionProgress"
                            control={control}
                            render={({ field }) => (

                                <TextInput
                                    {...field}
                                    select
                                    label="Current Progress"
                                >

                                    <option value="">
                                        Select Progress
                                    </option>

                                    <option value="FOUNDATION">
                                        Foundation
                                    </option>

                                    <option value="STRUCTURE">
                                        Structure
                                    </option>

                                    <option value="BRICKWORK">
                                        Brick Work
                                    </option>

                                    <option value="FINISHING">
                                        Finishing
                                    </option>

                                </TextInput>

                            )}
                        />

                    </Grid>

                )}

            </Grid>

        </FormSection>

    );

}

export default PlanningSection;