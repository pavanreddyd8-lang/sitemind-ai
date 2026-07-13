import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Button,
    Card,
    CardContent,
    Grid,
    MenuItem,
    TextField,
    Typography
} from "@mui/material";

import { useCreateSite } from "../../hooks/useCreateSite";

function CreateSiteForm() {

    const navigate = useNavigate();

    const createSiteMutation = useCreateSite();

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

                alert("✅ Site created successfully!");

                navigate("/dashboard");

            },

            onError: (error) => {

                console.error(error);

                alert(
                    error.response?.data?.message ??
                    "Failed to create site"
                );

            }

        });

    };

    return (

        <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{ mt: 4 }}
        >

            {/* Site Information */}

            <Card>

                <CardContent>

                    <Typography variant="h6" mb={3}>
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

                    <Typography variant="h6" mb={3}>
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

                        <Grid size={{ xs: 6 }}>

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

                        <Grid size={{ xs: 6 }}>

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

                    <Typography variant="h6" mb={3}>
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
                                        InputLabelProps={{ shrink: true }}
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
                                        InputLabelProps={{ shrink: true }}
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
                                        minRows={4}
                                        label="Description"
                                    />

                                )}
                            />

                        </Grid>

                    </Grid>

                </CardContent>

            </Card>

            {/* Actions */}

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

                <Button
                    variant="contained"
                    type="submit"
                    disabled={createSiteMutation.isPending}
                >
                    {createSiteMutation.isPending
                        ? "Creating..."
                        : "Create Site"}
                </Button>

            </Box>

        </Box>

    );

}

export default CreateSiteForm;