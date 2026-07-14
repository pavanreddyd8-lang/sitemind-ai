import {
    Box,
    Grid,
    IconButton,
    MenuItem,
    Typography
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import VideocamIcon from "@mui/icons-material/Videocam";

import {
    useFieldArray,
    Controller,
    useFormContext
} from "react-hook-form";

import FormSection from "../../../../ui/FormSection";
import TextInput from "../../../../common/Input/TextInput";
import PrimaryButton from "../../../../common/Button/PrimaryButton";

const CAMERA_LOCATIONS = [
    "Entrance Gate",
    "Exit Gate",
    "Parking",
    "Material Yard",
    "Storage Area",
    "Site Office",
    "Tower Crane",
    "Lift",
    "Floor",
    "Custom"
];

const CAMERA_PURPOSES = [
    "Attendance",
    "Security",
    "Safety Monitoring",
    "Material Monitoring",
    "Equipment Monitoring",
    "General Surveillance"
];

function CameraPlanningSection() {

    const {
        control,
        formState: { errors }
    } = useFormContext();

    const {
        fields,
        append,
        remove
    } = useFieldArray({

        control,

        name: "cameraPlans"

    });

    const addCamera = () => {

        append({

            location: "",

            quantity: 1,

            purpose: "",

            notes: ""

        });

    };

    return (

        <FormSection
            title="Camera Planning"
            icon={<VideocamIcon color="primary" />}
        >

            {fields.length === 0 && (

                <Typography
                    color="text.secondary"
                    mb={3}
                >
                    No camera locations added yet.
                </Typography>

            )}

            {fields.map((field, index) => (

                <Box
                    key={field.id}
                    sx={{
                        mb: 4,
                        p: 3,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2
                    }}
                >

                    <Grid container spacing={3}>

                        <Grid item xs={12} md={6}>

                            <Controller
                                name={`cameraPlans.${index}.location`}
                                control={control}
                                rules={{
                                    required: "Location is required"
                                }}
                                render={({ field }) => (

                                    <TextInput
                                        {...field}
                                        select
                                        label="Location"
                                        error={!!errors.cameraPlans?.[index]?.location}
                                        helperText={
                                            errors.cameraPlans?.[index]?.location?.message
                                        }
                                    >

                                        {CAMERA_LOCATIONS.map(location => (

                                            <MenuItem
                                                key={location}
                                                value={location}
                                            >
                                                {location}
                                            </MenuItem>

                                        ))}

                                    </TextInput>

                                )}
                            />

                        </Grid>

                        <Grid item xs={12} md={6}>

                            <Controller
                                name={`cameraPlans.${index}.quantity`}
                                control={control}
                                rules={{
                                    required: "Quantity is required",
                                    min: {
                                        value: 1,
                                        message: "Minimum 1 camera"
                                    }
                                }}
                                render={({ field }) => (

                                    <TextInput
                                        {...field}
                                        type="number"
                                        label="Quantity"
                                        error={!!errors.cameraPlans?.[index]?.quantity}
                                        helperText={
                                            errors.cameraPlans?.[index]?.quantity?.message
                                        }
                                    />

                                )}
                            />

                        </Grid>

                        <Grid item xs={12} md={6}>

                            <Controller
                                name={`cameraPlans.${index}.purpose`}
                                control={control}
                                render={({ field }) => (

                                    <TextInput
                                        {...field}
                                        select
                                        label="Purpose"
                                    >

                                        {CAMERA_PURPOSES.map(purpose => (

                                            <MenuItem
                                                key={purpose}
                                                value={purpose}
                                            >
                                                {purpose}
                                            </MenuItem>

                                        ))}

                                    </TextInput>

                                )}
                            />

                        </Grid>

                        <Grid item xs={12} md={6}>

                            <Controller
                                name={`cameraPlans.${index}.notes`}
                                control={control}
                                render={({ field }) => (

                                    <TextInput
                                        {...field}
                                        label="Notes"
                                    />

                                )}
                            />

                        </Grid>

                    </Grid>

                    <Box
                        mt={2}
                        display="flex"
                        justifyContent="flex-end"
                    >

                        <IconButton
                            color="error"
                            onClick={() => remove(index)}
                        >

                            <DeleteIcon />

                        </IconButton>

                    </Box>

                </Box>

            ))}

            <PrimaryButton
                startIcon={<AddIcon />}
                onClick={addCamera}
            >
                Add Camera Location
            </PrimaryButton>

        </FormSection>

    );

}

export default CameraPlanningSection;