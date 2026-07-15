import { TextField } from "@mui/material";
import { useFormContext } from "react-hook-form";

function FormDateField({

                           name,

                           label

                       }) {

    const {

        register,

        formState: { errors }

    } = useFormContext();

    return (

        <TextField

            fullWidth

            type="date"

            label={label}

            InputLabelProps={{
                shrink: true
            }}

            error={!!errors[name]}

            helperText={errors[name]?.message}

            {...register(name)}

        />

    );

}

export default FormDateField;