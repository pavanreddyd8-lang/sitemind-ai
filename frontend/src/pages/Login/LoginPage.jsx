import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";

import {
    Box,
    Typography,
    Link
} from "@mui/material";

import AuthLayout from "../../layouts/AuthLayout";
import Logo from "../../components/common/Logo/Logo";
import TextInput from "../../components/common/Input/TextInput";
import PrimaryButton from "../../components/common/Button/PrimaryButton";

import ROUTES from "../../constants/routes";
import { login } from "../../services/api/authService";
import { saveToken } from "../../services/storage/tokenStorage";

function LoginPage() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const {
        control,
        handleSubmit,
        formState: { errors }
    } = useForm({
        defaultValues: {
            email: "",
            password: ""
        }
    });

    const onSubmit = async (data) => {

        try {

            setLoading(true);

            const response = await login({
                email: data.email,
                password: data.password
            });

            saveToken(response.data.accessToken);

            navigate(ROUTES.DASHBOARD);

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ??
                "Invalid email or password"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <AuthLayout>

            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                mb={4}
            >

                <Logo width={100} />

                <Typography
                    variant="h4"
                    mt={2}
                    fontWeight={700}
                >
                    Welcome Back
                </Typography>

                <Typography
                    color="text.secondary"
                    mt={1}
                    textAlign="center"
                >
                    Sign in to continue to SiteMind AI
                </Typography>

            </Box>

            <form onSubmit={handleSubmit(onSubmit)}>

                <Controller
                    name="email"
                    control={control}
                    rules={{
                        required: "Email is required",
                        pattern: {
                            value: /^\S+@\S+\.\S+$/,
                            message: "Invalid email address"
                        }
                    }}
                    render={({ field }) => (
                        <TextInput
                            {...field}
                            label="Work Email"
                            error={!!errors.email}
                            helperText={errors.email?.message}
                        />
                    )}
                />

                <Controller
                    name="password"
                    control={control}
                    rules={{
                        required: "Password is required"
                    }}
                    render={({ field }) => (
                        <TextInput
                            {...field}
                            type="password"
                            label="Password"
                            error={!!errors.password}
                            helperText={errors.password?.message}
                        />
                    )}
                />

                <PrimaryButton
                    type="submit"
                    loading={loading}
                >
                    Sign In
                </PrimaryButton>

            </form>

            <Typography
                align="center"
                mt={4}
            >
                Don't have an account?
                <br />
                <Link
                    underline="hover"
                    sx={{
                        cursor: "pointer",
                        fontWeight: 600
                    }}
                    onClick={() => navigate(ROUTES.REGISTER)}
                >
                    Create Company Account
                </Link>
            </Typography>

        </AuthLayout>

    );
}

export default LoginPage;