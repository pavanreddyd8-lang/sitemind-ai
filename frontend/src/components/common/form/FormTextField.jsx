import { TextField } from "@mui/material";
import { useFormContext } from "react-hook-form";

function FormTextField({

                           name,

                           label,

                           multiline = false,

                           rows = 1,

                           ...props

                       }) {

    const {

        register,

        formState: { errors }

    } = useFormContext();

    return (

        <TextField

            fullWidth

            label={label}

            multiline={multiline}

            rows={rows}

            error={!!errors[name]}

            helperText={errors[name]?.message}

            {...register(name)}

            {...props}

        />

    );

}

export default FormTextField;