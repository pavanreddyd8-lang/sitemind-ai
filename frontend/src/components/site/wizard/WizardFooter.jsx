import { Box, Button } from "@mui/material";

function WizardFooter({

                          activeStep,
                          totalSteps,
                          onBack,
                          onNext

                      }) {

    return (

        <Box
            display="flex"
            justifyContent="space-between"
            mt={5}
        >

            <Button
                variant="outlined"
                disabled={activeStep === 0}
                onClick={onBack}
            >
                Back
            </Button>

            <Button
                variant="contained"
                onClick={onNext}
            >
                {activeStep === totalSteps - 1
                    ? "Finish"
                    : "Continue"}
            </Button>

        </Box>

    );

}

export default WizardFooter;