import { Box } from "@mui/material";

import PrimaryButton from "../../../../common/Button/PrimaryButton";

function ReviewActions({
                           loading,
                           onSubmit
                       }) {

    return (

        <Box
            mt={4}
            display="flex"
            justifyContent="flex-end"
        >

            <PrimaryButton
                onClick={onSubmit}
                loading={loading}
            >
                Create Construction Site
            </PrimaryButton>

        </Box>

    );

}

export default ReviewActions;