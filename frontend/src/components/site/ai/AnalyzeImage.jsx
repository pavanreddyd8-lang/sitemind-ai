import { useState } from "react";

import {
    Card,
    CardContent,
    Typography,
    Button,
    Stack,
    Alert,
    CircularProgress
} from "@mui/material";

import { useQueryClient } from "@tanstack/react-query";

import { analyzeSiteImage } from "../../../services/api/siteApi";

function AnalyzeImage({ siteId }) {

    const [file, setFile] = useState(null);

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const queryClient = useQueryClient();

    const handleFileChange = (event) => {

        if (event.target.files.length > 0) {

            setFile(event.target.files[0]);

            setMessage("");

        }

    };

    const handleAnalyze = async () => {

        if (!file) {

            setMessage("Please choose an image first.");

            return;

        }

        try {

            setLoading(true);

            setMessage("");

            await analyzeSiteImage(siteId, file);

            await queryClient.invalidateQueries({
                queryKey: ["timeline", siteId]
            });

            setMessage("AI analysis completed successfully.");

            setFile(null);

        } catch (error) {

            console.error(error);

            setMessage("Failed to analyze image.");

        } finally {

            setLoading(false);

        }

    };

    return (

        <Card sx={{ mb: 3 }}>

            <CardContent>

                <Typography
                    variant="h6"
                    gutterBottom
                >

                    Upload Construction Image

                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 3 }}
                >

                    Upload an image to analyze the current construction progress.

                </Typography>

                <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                >

                    <Button
                        variant="outlined"
                        component="label"
                    >

                        Choose Image

                        <input
                            hidden
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                        />

                    </Button>

                    <Button
                        variant="contained"
                        disabled={loading}
                        onClick={handleAnalyze}
                    >

                        {loading ? (

                            <CircularProgress
                                size={20}
                                color="inherit"
                            />

                        ) : (

                            "Analyze"

                        )}

                    </Button>

                </Stack>

                {file && (

                    <Typography
                        sx={{ mt: 2 }}
                    >

                        Selected: {file.name}

                    </Typography>

                )}

                {message && (

                    <Alert
                        sx={{ mt: 3 }}
                        severity={
                            message.startsWith("AI")
                                ? "success"
                                : "warning"
                        }
                    >

                        {message}

                    </Alert>

                )}

            </CardContent>

        </Card>

    );

}

export default AnalyzeImage;