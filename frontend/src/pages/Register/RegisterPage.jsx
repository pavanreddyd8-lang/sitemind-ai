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
import { register } from "../../services/api/authService";

function RegisterPage() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const {
        control,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm({
        defaultValues: {
            companyName: "",
            fullName: "",
            email: "",
            phoneNumber: "",
            password: "",
            confirmPassword: ""
        }
    });

    const password = watch("password");

    const onSubmit = async (data) => {

        try {

            setLoading(true);

            const request = {
                companyName: data.companyName,
                companyEmail: data.email,
                phone: data.phoneNumber,
                gstNumber: "",
                fullName: data.fullName,
                password: data.password
            };

            const response = await register(request);

            alert(response.message);

            navigate(ROUTES.LOGIN);

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Registration failed."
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
                    Create Company Account
                </Typography>

                <Typography
                    color="text.secondary"
                    mt={1}
                    textAlign="center"
                >
                    Start managing your construction projects with SiteMind AI
                </Typography>

            </Box>

            <form onSubmit={handleSubmit(onSubmit)}>

                <Controller
                    name="companyName"
                    control={control}
                    rules={{
                        required: "Company Name is required"
                    }}
                    render={({ field }) => (
                        <TextInput
                            {...field}
                            label="Company Name"
                            error={!!errors.companyName}
                            helperText={errors.companyName?.message}
                        />
                    )}
                />

                <Controller
                    name="fullName"
                    control={control}
                    rules={{
                        required: "Your Name is required"
                    }}
                    render={({ field }) => (
                        <TextInput
                            {...field}
                            label="Your Name"
                            error={!!errors.fullName}
                            helperText={errors.fullName?.message}
                        />
                    )}
                />

                <Controller
                    name="email"
                    control={control}
                    rules={{
                        required: "Work Email is required",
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
                    name="phoneNumber"
                    control={control}
                    rules={{
                        required: "Phone Number is required",
                        pattern: {
                            value: /^[0-9]{10}$/,
                            message: "Enter a valid 10-digit phone number"
                        }
                    }}
                    render={({ field }) => (
                        <TextInput
                            {...field}
                            label="Phone Number"
                            error={!!errors.phoneNumber}
                            helperText={errors.phoneNumber?.message}
                        />
                    )}
                />

                <Controller
                    name="password"
                    control={control}
                    rules={{
                        required: "Password is required",
                        minLength: {
                            value: 8,
                            message: "Minimum 8 characters"
                        }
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

                <Controller
                    name="confirmPassword"
                    control={control}
                    rules={{
                        required: "Confirm Password is required",
                        validate: value =>
                            value === password || "Passwords do not match"
                    }}
                    render={({ field }) => (
                        <TextInput
                            {...field}
                            type="password"
                            label="Confirm Password"
                            error={!!errors.confirmPassword}
                            helperText={errors.confirmPassword?.message}
                        />
                    )}
                />

                <PrimaryButton
                    type="submit"
                    loading={loading}
                >
                    Create Company
                </PrimaryButton>

            </form>

            <Typography
                align="center"
                mt={4}
            >
                Already have an account?
                <br />
                <Link
                    underline="hover"
                    sx={{
                        cursor: "pointer",
                        fontWeight: 600
                    }}
                    onClick={() => navigate(ROUTES.LOGIN)}
                >
                    Sign In
                </Link>
            </Typography>

        </AuthLayout>
    );
}

export default RegisterPage;