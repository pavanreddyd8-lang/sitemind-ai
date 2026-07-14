import {
    Grid,
    Checkbox,
    FormControlLabel
} from "@mui/material";

import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";

import { Controller, useFormContext } from "react-hook-form";

import FormSection from "../../../../ui/FormSection";

const SAFETY_OPTIONS = [
    {
        key: "helmet",
        label: "Helmet Required"
    },
    {
        key: "vest",
        label: "Safety Vest Required"
    },
    {
        key: "shoes",
        label: "Safety Shoes Required"
    },
    {
        key: "gloves",
        label: "Safety Gloves Required"
    },
    {
        key: "restrictedZones",
        label: "Restricted Zones"
    },
    {
        key: "visitorRegistration",
        label: "Visitor Registration Required"
    },
    {
        key: "fireExtinguishers",
        label: "Fire Extinguishers Available"
    },
    {
        key: "firstAid",
        label: "First Aid Available"
    }
];

function SafetySection() {

    const { control } = useFormContext();

    return (

        <FormSection
            title="Safety Requirements"
            icon={<HealthAndSafetyIcon color="primary" />}
        >

            <Grid container spacing={2}>

                {SAFETY_OPTIONS.map(option => (

                    <Grid
                        item
                        xs={12}
                        md={6}
                        key={option.key}
                    >

                        <Controller
                            name={`safety.${option.key}`}
                            control={control}
                            render={({ field }) => (

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={field.value ?? false}
                                            onChange={field.onChange}
                                        />
                                    }
                                    label={option.label}
                                />

                            )}
                        />

                    </Grid>

                ))}

            </Grid>

        </FormSection>

    );

}

export default SafetySection;