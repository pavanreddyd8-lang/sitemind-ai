import {
    MenuItem,
    TextField
} from "@mui/material";

import { Controller, useFormContext } from "react-hook-form";

function FormSelect({

                        name,

                        label,

                        options

                    }) {

    const {

        control,

        formState: { errors }

    } = useFormContext();

    return (

        <Controller

            name={name}

            control={control}

            render={({ field }) => (

                <TextField

                    {...field}

                    fullWidth

                    select

                    label={label}

                    error={!!errors[name]}

                    helperText={errors[name]?.message}

                >

                    {options.map(option => (

                        <MenuItem

                            key={option.value}

                            value={option.value}

                        >

                            {option.label}

                        </MenuItem>

                    ))}

                </TextField>

            )}

        />

    );

}

export default FormSelect;