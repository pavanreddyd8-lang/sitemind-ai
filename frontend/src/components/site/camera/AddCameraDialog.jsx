import {
    Stack,
    TextField,
    MenuItem
} from "@mui/material";

import { FormProvider, useForm } from "react-hook-form";

import FormDialog from "../../common/dialog/FormDialog";

import { useCreateCamera } from "../../../hooks/useCreateCamera";

const cameraTypes = [

    "BULLET",

    "DOME",

    "PTZ",

    "PANORAMIC_360",

    "FISHEYE",

    "THERMAL",

    "BODY_WORN",

    "DRONE",

    "OTHER"

];

function AddCameraDialog({

    open,

    onClose,

    siteId

}) {

    const methods = useForm({

        defaultValues: {

            displayName: "",

            cameraType: "PTZ",

            zone: "",

            location: "",

            installationDate: "",

            notes: ""

        }

    });

    const createCamera = useCreateCamera(siteId);

    const submit = methods.handleSubmit(values => {

        createCamera.mutate(values, {

            onSuccess: () => {

                methods.reset();

                onClose();

            }

        });

    });

    return (

        <FormProvider {...methods}>

            <FormDialog

                open={open}

                title="Add Camera"

                onClose={onClose}

                onSubmit={submit}

                loading={createCamera.isPending}

                submitText="Create Camera"

            >

                <Stack spacing={2} mt={1}>

                    <TextField
                        label="Display Name"
                        {...methods.register("displayName")}
                        fullWidth
                    />

                    <TextField
                        select
                        label="Camera Type"
                        defaultValue="PTZ"
                        {...methods.register("cameraType")}
                        fullWidth
                    >

                        {cameraTypes.map(type => (

                            <MenuItem
                                key={type}
                                value={type}
                            >

                                {type}

                            </MenuItem>

                        ))}

                    </TextField>

                    <TextField
                        label="Zone"
                        {...methods.register("zone")}
                        fullWidth
                    />

                    <TextField
                        label="Location"
                        {...methods.register("location")}
                        fullWidth
                    />

                    <TextField
                        type="date"
                        label="Installation Date"
                        InputLabelProps={{
                            shrink: true
                        }}
                        {...methods.register("installationDate")}
                        fullWidth
                    />

                    <TextField
                        label="Notes"
                        multiline
                        rows={3}
                        {...methods.register("notes")}
                        fullWidth
                    />

                </Stack>

            </FormDialog>

        </FormProvider>

    );

}

export default AddCameraDialog;