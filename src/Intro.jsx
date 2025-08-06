import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';



export default function Intro() {
  return (
    <Box component="section" sx = {{textAlign: "center" , padding: 4}}>
        <Typography variant="h6" gutterBottom>Hello I'm</Typography>
        <Typography variant="h4" gutterBottom >Prakhar Kushwaha</Typography>
        <Stack direction="row" 
        spacing={2} 
        justifyContent="center" 
        flexWrap = "wrap"
        sx={{ marginTop: 2 }}>
                <Chip label="Writer" color="primary" variant="outlined" />
                <Chip label="Author" color="primary" variant="outlined" />
                <Chip label="Poet" color="primary" variant="outlined" />
                <Chip label="Full Stack Developer" color="primary" variant="outlined" />       
        </Stack>
        {/* <Typography variant="h5" gutterBottom>Pen Name : Pen of Despair</Typography> */}
        <Typography variant="h5" gutterBottom>About Me</Typography>
        <Typography variant="h6" gutterBottom>a soul divided between poetry and Programming. My heart belongs to Literature , my mind belongs to code. I've published books , written countless verses (hehe , too shy to share them ) and now I am mastering Java to weave stories in the Language of Machines.<br>
        </br>If I dont know the names of emotions , would I still know How to Judge?
        </Typography>

    </Box>
  );
}