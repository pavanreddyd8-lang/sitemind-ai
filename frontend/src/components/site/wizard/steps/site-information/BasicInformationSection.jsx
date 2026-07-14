import { Grid, Typography, MenuItem } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

import TextInput from "../../../../common/Input/TextInput";

const SITE_TYPES = [
    "RESIDENTIAL",
    "COMMERCIAL",
    "INDUSTRIAL",
    "INFRASTRUCTURE"
];

function BasicInformationSection() {

    const {
        control,
        formState: { errors }
    } = useFormContext();

    return (

        <>
            <Typography
                variant="h5"
                fontWeight={700}
                mt={6}
                mb={3}
            >
                Basic Information
            </Typography>

            <Grid container spacing={3}>

                <Grid item xs={12} md={6}>

                    <Controller
                        name="siteName"
                        control={control}
                        rules={{
                            required: "Site name is required"
                        }}
                        render={({ field }) => (

                            <TextInput
                                {...field}
                                label="Site Name"
                                error={!!errors.siteName}
                                helperText={errors.siteName?.message}
                            />

                        )}
                    />

                </Grid>

                <Grid item xs={12} md={6}>

                    <Controller
                        name="clientName"
                        control={control}
                        rules={{
                            required: "Client name is required"
                        }}
                        render={({ field }) => (

                            <TextInput
                                {...field}
                                label="Client Name"
                                error={!!errors.clientName}
                                helperText={errors.clientName?.message}
                            />

                        )}
                    />

                </Grid>

                <Grid item xs={12}>

                    <Controller
                        name="siteType"
                        control={control}
                        rules={{
                            required: "Site type is required"
                        }}
                        render={({ field }) => (

                            <TextInput
                                {...field}
                                select
                                label="Site Type"
                                error={!!errors.siteType}
                                helperText={errors.siteType?.message}
                            >

                                {SITE_TYPES.map(type => (

                                    <MenuItem
                                        key={type}
                                        value={type}
                                    >
                                        {type.replace("_", " ")}
                                    </MenuItem>

                                ))}

                            </TextInput>

                        )}
                    />

                </Grid>

            </Grid>

        </>

    );

}

export default BasicInformationSection;