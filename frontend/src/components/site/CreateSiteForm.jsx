import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import {
    Alert,
    Box,
    Card,
    CardContent,
    Grid,
    MenuItem,
    Snackbar,
    TextField,
    Typography,
    Button
} from "@mui/material";

import LoadingButton from "@mui/lab/LoadingButton";

import { useCreateSite } from "../../hooks/useCreateSite";

function CreateSiteForm() {

    const navigate = useNavigate();

    const createSiteMutation = useCreateSite();

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success"
    });

    const {
        control,
        handleSubmit,
        formState: { errors }
    } = useForm({

        defaultValues: {

            siteName: "",
            clientName: "",
            siteType: "COMMERCIAL",

            address: "",
            city: "",
            state: "",
            country: "India",

            startDate: "",
            expectedCompletionDate: "",
            description: ""

        }

    });

    const onSubmit = (data) => {

        createSiteMutation.mutate(data, {

            onSuccess: () => {

                setSnackbar({

                    open: true,
                    message: "Site created successfully!",
                    severity: "success"

                });

                setTimeout(() => {

                    navigate("/dashboard");

                }, 1200);

            },

            onError: (error) => {

                setSnackbar({

                    open: true,
                    message:
                        error.response?.data?.message ??
                        "Failed to create site",

                    severity: "error"

                });

            }

        });

    };

    return (

        <>

            <Box
                component="form"
                onSubmit={handleSubmit(onSubmit)}
                sx={{ mt: 4 }}
            >

                {/* Site Information */}

                <Card>

                    <CardContent>

                        <Typography
                            variant="h6"
                            gutterBottom
                        >
                            Site Information
                        </Typography>

                        <Grid container spacing={3}>

                            <Grid size={{ xs: 12, md: 6 }}>

                                <Controller
                                    name="siteName"
                                    control={control}
                                    rules={{
                                        required: "Site Name is required"
                                    }}
                                    render={({ field }) => (

                                        <TextField
                                            {...field}
                                            fullWidth
                                            label="Site Name"
                                            error={!!errors.siteName}
                                            helperText={errors.siteName?.message}
                                        />

                                    )}
                                />

                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }}>

                                <Controller
                                    name="clientName"
                                    control={control}
                                    rules={{
                                        required: "Client Name is required"
                                    }}
                                    render={({ field }) => (

                                        <TextField
                                            {...field}
                                            fullWidth
                                            label="Client Name"
                                            error={!!errors.clientName}
                                            helperText={errors.clientName?.message}
                                        />

                                    )}
                                />

                            </Grid>

                            <Grid size={{ xs: 12 }}>

                                <Controller
                                    name="siteType"
                                    control={control}
                                    render={({ field }) => (

                                        <TextField
                                            {...field}
                                            select
                                            fullWidth
                                            label="Site Type"
                                        >

                                            <MenuItem value="COMMERCIAL">
                                                Commercial
                                            </MenuItem>

                                            <MenuItem value="RESIDENTIAL">
                                                Residential
                                            </MenuItem>

                                            <MenuItem value="INDUSTRIAL">
                                                Industrial
                                            </MenuItem>

                                        </TextField>

                                    )}
                                />

                            </Grid>

                        </Grid>

                    </CardContent>

                </Card>

                {/* Location */}

                <Card sx={{ mt: 3 }}>

                    <CardContent>

                        <Typography
                            variant="h6"
                            gutterBottom
                        >
                            Location
                        </Typography>

                        <Grid container spacing={3}>

                            <Grid size={{ xs: 12 }}>

                                <Controller
                                    name="address"
                                    control={control}
                                    rules={{
                                        required: "Address is required"
                                    }}
                                    render={({ field }) => (

                                        <TextField
                                            {...field}
                                            fullWidth
                                            label="Address"
                                            error={!!errors.address}
                                            helperText={errors.address?.message}
                                        />

                                    )}
                                />

                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }}>

                                <Controller
                                    name="city"
                                    control={control}
                                    rules={{
                                        required: "City is required"
                                    }}
                                    render={({ field }) => (

                                        <TextField
                                            {...field}
                                            fullWidth
                                            label="City"
                                            error={!!errors.city}
                                            helperText={errors.city?.message}
                                        />

                                    )}
                                />

                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }}>

                                <Controller
                                    name="state"
                                    control={control}
                                    rules={{
                                        required: "State is required"
                                    }}
                                    render={({ field }) => (

                                        <TextField
                                            {...field}
                                            fullWidth
                                            label="State"
                                            error={!!errors.state}
                                            helperText={errors.state?.message}
                                        />

                                    )}
                                />

                            </Grid>

                            <Grid size={{ xs: 12 }}>

                                <Controller
                                    name="country"
                                    control={control}
                                    render={({ field }) => (

                                        <TextField
                                            {...field}
                                            fullWidth
                                            label="Country"
                                        />

                                    )}
                                />

                            </Grid>

                        </Grid>

                    </CardContent>

                </Card>

                {/* Project Details */}

                <Card sx={{ mt: 3 }}>

                    <CardContent>

                        <Typography
                            variant="h6"
                            gutterBottom
                        >
                            Project Details
                        </Typography>

                        <Grid container spacing={3}>

                            <Grid size={{ xs: 12, md: 6 }}>

                                <Controller
                                    name="startDate"
                                    control={control}
                                    rules={{
                                        required: "Start Date is required"
                                    }}
                                    render={({ field }) => (

                                        <TextField
                                            {...field}
                                            type="date"
                                            fullWidth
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

                            <Grid size={{ xs: 12, md: 6 }}>

                                <Controller
                                    name="expectedCompletionDate"
                                    control={control}
                                    render={({ field }) => (

                                        <TextField
                                            {...field}
                                            type="date"
                                            fullWidth
                                            label="Expected Completion Date"
                                            InputLabelProps={{
                                                shrink: true
                                            }}
                                        />

                                    )}
                                />

                            </Grid>

                            <Grid size={{ xs: 12 }}>

                                <Controller
                                    name="description"
                                    control={control}
                                    render={({ field }) => (

                                        <TextField
                                            {...field}
                                            fullWidth
                                            multiline
                                            rows={4}
                                            label="Description"
                                        />

                                    )}
                                />

                            </Grid>

                        </Grid>

                    </CardContent>

                </Card>

                {/* Buttons */}

                <Box
                    display="flex"
                    justifyContent="flex-end"
                    gap={2}
                    mt={4}
                >

                    <Button
                        variant="outlined"
                        onClick={() => navigate("/dashboard")}
                    >
                        Cancel
                    </Button>

                    <LoadingButton
                        variant="contained"
                        type="submit"
                        loading={createSiteMutation.isPending}
                    >
                        Create Site
                    </LoadingButton>

                </Box>

            </Box>

            {/* Snackbar */}

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() =>
                    setSnackbar({
                        ...snackbar,
                        open: false
                    })
                }
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right"
                }}
            >

                <Alert
                    severity={snackbar.severity}
                    variant="filled"
                    onClose={() =>
                        setSnackbar({
                            ...snackbar,
                            open: false
                        })
                    }
                >
                    {snackbar.message}
                </Alert>

            </Snackbar>

        </>

    );

}

export default CreateSiteForm;