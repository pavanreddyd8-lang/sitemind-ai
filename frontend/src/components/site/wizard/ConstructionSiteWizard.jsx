import { useState } from "react";
import {
    Box,
    Card,
    CardContent,
    Typography,
    Snackbar,
    Alert
} from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import WizardStepper from "./WizardStepper";
import WizardFooter from "./WizardFooter";

import SiteInformationStep from "./steps/SiteInformationStep";
import SiteSetupStep from "./steps/SiteSetupStep";
import ReviewStep from "./steps/ReviewStep";

import { mapWizardToCreateSiteRequest } from "../../../mappers/siteMapper";
import { useCreateSite } from "../../../hooks/useCreateSite";
import ROUTES from "../../../constants/routes.js";

const steps = [
    "Site Information",
    "Construction Planning",
    "Review"
];

function ConstructionSiteWizard() {

    const methods = useForm({

        mode: "onTouched",

        defaultValues: {

            constructionType: "NEW_CONSTRUCTION",

            siteName: "",

            clientName: "",

            siteType: "",

            address: "",

            city: "",

            state: "",

            country: "India",

            startDate: "",

            expectedCompletionDate: "",

            description: "",

            estimatedWorkers: "",

            estimatedFloors: "",

            constructionProgress: "",

            documents: {

                siteLayout: null,

                blueprint: null,

                siteImages: []

            },

            cctvOption: "LATER",

            cameraPlans: [],

            safety: {

                helmet: true,

                vest: true,

                shoes: true,

                gloves: false,

                restrictedZones: false,

                visitorRegistration: false,

                fireExtinguishers: false,

                firstAid: false

            }

        }

    });

    const navigate = useNavigate();

    const createSiteMutation = useCreateSite();

    const [activeStep, setActiveStep] = useState(0);

    const [successOpen, setSuccessOpen] = useState(false);

    const onSubmit = (values) => {

        const payload = mapWizardToCreateSiteRequest(values);

        createSiteMutation.mutate(payload, {

            onSuccess: (site) => {

                setSuccessOpen(true);

                setTimeout(() => {

                    navigate(ROUTES.SITE_WORKSPACE(id));

                }, 800);

            }

        });

    };

    const next = async () => {

        if (activeStep === 0) {

            const valid = await methods.trigger();

            if (!valid) {

                return;

            }

        }

        if (activeStep < steps.length - 1) {

            setActiveStep(prev => prev + 1);

            return;

        }

        methods.handleSubmit(onSubmit)();

    };

    const back = () => {

        if (activeStep > 0) {

            setActiveStep(prev => prev - 1);

        }

    };

    const renderStep = () => {

        switch (activeStep) {

            case 0:
                return <SiteInformationStep />;

            case 1:
                return <SiteSetupStep />;

            case 2:
                return <ReviewStep />;

            default:
                return null;

        }

    };

    return (

        <FormProvider {...methods}>

            <Box
                maxWidth="1000px"
                mx="auto"
            >

                <Typography
                    variant="h4"
                    fontWeight={700}
                    mb={1}
                >
                    Add Construction Site
                </Typography>

                <Typography
                    color="text.secondary"
                    mb={4}
                >
                    Complete the setup to onboard your construction site.
                </Typography>

                <Card>

                    <CardContent sx={{ p: 4 }}>

                        <WizardStepper
                            steps={steps}
                            activeStep={activeStep}
                        />

                        <Box
                            mt={5}
                            mb={5}
                        >

                            {renderStep()}

                        </Box>

                        <WizardFooter
                            activeStep={activeStep}
                            totalSteps={steps.length}
                            onBack={back}
                            onNext={next}
                            loading={createSiteMutation.isPending}
                        />

                    </CardContent>

                </Card>

                <Snackbar
                    open={successOpen}
                    autoHideDuration={1500}
                >

                    <Alert severity="success">

                        Construction Site Created Successfully

                    </Alert>

                </Snackbar>

            </Box>

        </FormProvider>

    );

}

export default ConstructionSiteWizard;