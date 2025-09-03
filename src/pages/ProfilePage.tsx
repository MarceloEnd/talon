import { Box, Grid, Paper, Typography } from "@mui/material";
import useHookPut from "../hooks/useHookPut";

export const ProfilePage = () => {
    const payload = {
        "attributes": {
            "Language": "english",
            "ShippingCountry": "DE"
        },
        "audiencesChanges": {
        "adds": [
            671,
        ],
        "deletes": [
            672
        ]
        }
    }
    
    const { data, loading, error } = useHookPut('v2/customer_profiles/7?runRuleEngine=true',payload);

    return(
        <div>
            <Box sx={{ mt: 4, width: '100%', maxWidth: 1200 }}>
            <Grid container spacing={2}>
                <Grid size={12} >
                    <Paper elevation={3} sx={{ padding: 2, textAlign: 'center' }}>
                        <Typography variant="h6">Coupons</Typography>
                        {(data?.createdCoupons !== undefined) && 
                            <div>Created: {data?.createdCoupons.length}</div>
                        }
                    </Paper>
                </Grid>
                <Grid size={12} >
                    <Paper elevation={3} sx={{ padding: 2, textAlign: 'center' }}>
                        <Typography variant="h6">Referrals</Typography>
                        {(data?.createdReferrals !== undefined) && 
                            <div>Created: {data?.createdReferrals.length}</div>
                        }
                    </Paper>
                </Grid>
                <Grid size={12} >
                    <Paper elevation={3} sx={{ padding: 2, textAlign: 'center' }}>
                        <Typography variant="h6">Effects</Typography>
                        {data?.effects !== undefined && 
                            <>
                            <div>Created: {data?.effects.length}</div>
                            {data?.effects.map((effect : any) =>
                                <>
                                    <div>{effect.campaignId.toString()} | {effect.ruleName}</div>
                                </>
                            )}
                            </>
                        }
                    </Paper>
                </Grid>
            </Grid>
        </Box>
        </div>
    );
}