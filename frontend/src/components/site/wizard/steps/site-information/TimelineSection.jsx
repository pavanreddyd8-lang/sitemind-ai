import { Grid } from "@mui/material";
import EventIcon from "@mui/icons-material/Event";
import { Controller, useFormContext } from "react-hook-form";

import FormSection from "../../../../ui/FormSection";
import TextInput from "../../../../common/Input/TextInput";

function TimelineSection() {

    const {
        control,
        formState: { errors }
    } = useFormContext();

    return (

        <FormSection
            title="Project Timeline"
            icon={<EventIcon color="primary" />}
        >

            <Grid container spacing={3}>

                <Grid item xs={12} md={6}>

                    <Controller
                        name="startDate"
                        control={control}
                        rules={{
                            required: "Start date is required"
                        }}
                        render={({ field }) => (

                            <TextInput
                                {...field}
                                type="date"
                                label="Start Date"
                                InputLabelProps={{
                                    shrink: true
                                }}
                                error={!!errors.startDate}
                                helperText={errors.startDate?.message}
                            />

                        )}
                    />

                </Grid>

                <Grid item xs={12} md={6}>

                    <Controller
                        name="expectedCompletionDate"
                        control={control}
                        render={({ field }) => (

                            <TextInput
                                {...field}
                                type="date"
                                label="Expected Completion"
                                InputLabelProps={{
                                    shrink: true
                                }}
                            />

                        )}
                    />

                </Grid>

            </Grid>

        </FormSection>

    );

}

export default TimelineSection;