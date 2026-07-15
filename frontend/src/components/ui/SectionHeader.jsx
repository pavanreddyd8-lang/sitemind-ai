import { Stack, Typography } from "@mui/material";

function SectionHeader({
                           title,
                           subtitle,
                           action
                       }) {

    return (

        <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={3}
        >

            <div>

                <Typography
                    variant="h5"
                    fontWeight={700}
                >
                    {title}
                </Typography>

                {subtitle && (

                    <Typography
                        color="text.secondary"
                        mt={0.5}
                    >
                        {subtitle}
                    </Typography>

                )}

            </div>

            {action}

        </Stack>

    );

}

export default SectionHeader;