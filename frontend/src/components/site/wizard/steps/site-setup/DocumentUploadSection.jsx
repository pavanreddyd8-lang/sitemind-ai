import DescriptionIcon from "@mui/icons-material/Description";
import {
    Button,
    Grid,
    Typography
} from "@mui/material";
import { useFormContext } from "react-hook-form";

import FormSection from "../../../../ui/FormSection.jsx";

function DocumentUploadSection() {

    const {
        watch,
        setValue
    } = useFormContext();

    const documents = watch("documents");

    const handleFileChange = (field) => (event) => {

        const file = event.target.files[0];

        setValue(`documents.${field}`, file, {
            shouldDirty: true
        });

    };

    const handleImages = (event) => {

        const files = Array.from(event.target.files);

        setValue("documents.siteImages", files, {
            shouldDirty: true
        });

    };

    return (

        <FormSection
            title="Site Documents"
            icon={<DescriptionIcon color="primary" />}
        >

            <Grid container spacing={3}>

                <Grid item xs={12} md={4}>

                    <Typography mb={1}>
                        Site Layout
                    </Typography>

                    <Button
                        variant="outlined"
                        component="label"
                        fullWidth
                    >

                        Choose File

                        <input
                            hidden
                            type="file"
                            accept=".pdf,.png,.jpg,.jpeg"
                            onChange={handleFileChange("siteLayout")}
                        />

                    </Button>

                    {documents?.siteLayout && (

                        <Typography
                            variant="caption"
                            display="block"
                            mt={1}
                        >
                            {documents.siteLayout.name}
                        </Typography>

                    )}

                </Grid>

                <Grid item xs={12} md={4}>

                    <Typography mb={1}>
                        Blueprint
                    </Typography>

                    <Button
                        variant="outlined"
                        component="label"
                        fullWidth
                    >

                        Choose File

                        <input
                            hidden
                            type="file"
                            accept=".pdf,.png,.jpg,.jpeg"
                            onChange={handleFileChange("blueprint")}
                        />

                    </Button>

                    {documents?.blueprint && (

                        <Typography
                            variant="caption"
                            display="block"
                            mt={1}
                        >
                            {documents.blueprint.name}
                        </Typography>

                    )}

                </Grid>

                <Grid item xs={12} md={4}>

                    <Typography mb={1}>
                        Site Images
                    </Typography>

                    <Button
                        variant="outlined"
                        component="label"
                        fullWidth
                    >

                        Choose Images

                        <input
                            hidden
                            multiple
                            type="file"
                            accept="image/*"
                            onChange={handleImages}
                        />

                    </Button>

                    {documents?.siteImages?.length > 0 && (

                        <Typography
                            variant="caption"
                            display="block"
                            mt={1}
                        >
                            {documents.siteImages.length} image(s) selected
                        </Typography>

                    )}

                </Grid>

            </Grid>

        </FormSection>

    );

}

export default DocumentUploadSection;