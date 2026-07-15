import { Card, CardContent } from "@mui/material";

function SectionCard({
                         children,
                         sx
                     }) {

    return (

        <Card
            elevation={0}
            sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 3,
                ...sx
            }}
        >

            <CardContent>

                {children}

            </CardContent>

        </Card>

    );

}

export default SectionCard;