import { Grid } from "@mui/material";
import SiteCard from "./SiteCard";

export default function SiteGrid({ sites }) {

    return (

        <Grid container spacing={3}>

            {sites.map(site => (

                <Grid
                    size={{ xs: 12, md: 6, lg: 4 }}
                    key={site.id}
                >

                    <SiteCard site={site} />

                </Grid>

            ))}

        </Grid>

    );

}