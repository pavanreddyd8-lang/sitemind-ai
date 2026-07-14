import {
    Box,
    Step,
    StepLabel,
    Stepper,
    Typography
} from "@mui/material";

function WizardStepper({ steps, activeStep }) {

    return (

        <Box>

            <Typography
                variant="subtitle2"
                color="text.secondary"
                mb={2}
            >
                Step {activeStep + 1} of {steps.length}
            </Typography>

            <Stepper
                activeStep={activeStep}
                alternativeLabel
            >

                {steps.map((step) => (

                    <Step key={step}>

                        <StepLabel>

                            {step}

                        </StepLabel>

                    </Step>

                ))}

            </Stepper>

        </Box>

    );

}

export default WizardStepper;