import {
    Card,
    CardContent,
    Grid,
    Typography
} from "@mui/material";
import StatCard from "../../ui/StatCard.jsx";



function OverviewStats({ stats }){

return (

        <Grid
            container
            spacing={3}
        >

            {stats.map((item) => (

                <Grid
                    item
                    xs={12}
                    md={3}
                    key={item.title}
                >
                    <StatCard
                        title={item.title}
                        value={item.value}
                    />


                </Grid>

            ))}

        </Grid>

    );

}

export default OverviewStats;