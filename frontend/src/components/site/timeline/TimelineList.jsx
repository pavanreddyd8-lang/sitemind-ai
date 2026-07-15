import {
    Box,
    CircularProgress,
    Typography
} from "@mui/material";

import TimelineCard from "./TimelineCard";

import { useTimeline } from "../../../hooks/useTimeline";

function TimelineList({ siteId }) {

    const {

        data = [],

        isLoading

    } = useTimeline(siteId);

    if (isLoading) {

        return (

            <Box
                display="flex"
                justifyContent="center"
                mt={5}
            >

                <CircularProgress />

            </Box>

        );

    }

    if (data.length === 0) {

        return (

            <Typography mt={4}>

                No AI analysis found.

            </Typography>

        );

    }

    return (

        <>

            {data.map((item, index) => (

                <TimelineCard

                    key={index}

                    item={item}

                />

            ))}

        </>

    );

}

export default TimelineList;