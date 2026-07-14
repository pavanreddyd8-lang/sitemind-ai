import { Grid, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

import TextInput from "../../../../common/Input/TextInput";

function LocationSection() {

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
                Location
            </Typography>

            <Grid container spacing={3}>

                <Grid item xs={12}>
                    <Controller
                        name="address"
                        control={control}
                        rules={{
                            required: "Address is required"
                        }}
                        render={({ field }) => (
                            <TextInput
                                {...field}
                                label="Address"
                                error={!!errors.address}
                                helperText={errors.address?.message}
                            />
                        )}
                    />
                </Grid>

                <Grid item xs={12} md={4}>
                    <Controller
                        name="city"
                        control={control}
                        rules={{
                            required: "City is required"
                        }}
                        render={({ field }) => (
                            <TextInput
                                {...field}
                                label="City"
                                error={!!errors.city}
                                helperText={errors.city?.message}
                            />
                        )}
                    />
                </Grid>

                <Grid item xs={12} md={4}>
                    <Controller
                        name="state"
                        control={control}
                        rules={{
                            required: "State is required"
                        }}
                        render={({ field }) => (
                            <TextInput
                                {...field}
                                label="State"
                                error={!!errors.state}
                                helperText={errors.state?.message}
                            />
                        )}
                    />
                </Grid>

                <Grid item xs={12} md={4}>
                    <Controller
                        name="country"
                        control={control}
                        render={({ field }) => (
                            <TextInput
                                {...field}
                                label="Country"
                            />
                        )}
                    />
                </Grid>

            </Grid>

        </>

    );

}

export default LocationSection;