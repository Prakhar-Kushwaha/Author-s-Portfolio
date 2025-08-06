import {Reac , useState} from 'react';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import Grid from '@mui/material/Grid';

export default function ({ darkTheme, toggleTheme }){


    
    return (
        <>
            <Box>
                <AppBar>
                 <Grid container spacing={2}>
                         <Grid size={11}>
                        <Typography style={{padding:"4px" , marginLeft : "6px" }} variant="h6" color="inherit" component="div">
                            Prakhar Kushwaha
                        </Typography>
                        </Grid>
                        <Grid size = {1} >
                        <IconButton onClick = {toggleTheme}>
                            {darkTheme? <DarkModeIcon> </DarkModeIcon> : <LightModeIcon></LightModeIcon>}
                        </IconButton>
                        </Grid>
                  </Grid>
                </AppBar>
            </Box>
        </>
    )
}