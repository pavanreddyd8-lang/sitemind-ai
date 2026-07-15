import { Box, Button } from "@mui/material";

function WizardFooter({

                          activeStep,
                          totalSteps,
                          onBack,
                          onNext,
                          loading

                      }) {

    return (

        <Box
            display="flex"
            justifyContent="space-between"
            mt={5}
        >

            <Button
                variant="outlined"
                disabled={activeStep === 0 || loading}
                onClick={onBack}
            >
                Back
            </Button>

            <Button
                variant="contained"
                disabled={loading}
                onClick={onNext}
            >
                {loading
                    ? "Creating..."
                    : activeStep === totalSteps - 1
                        ? "Create Site"
                        : "Continue"}
            </Button>

        </Box>

    );

}

export default WizardFooter;