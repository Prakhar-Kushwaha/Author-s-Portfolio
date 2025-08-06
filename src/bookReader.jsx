import React from "React"
import { Container, Paper, Box } from '@mui/material';

export default function(){
    const images = [
        './public/img01.jpg',
        './public/img02.jpg'

    ];

    return (
        <>
          <Container maxWidth="md" sx={{ py: 4 }}>
                {
                    images.map((src , index) =>(
                        <Paper
                          key={index}
                          elevation={3}
                          sx={{
                            mb: 4,
                            overflow: 'hidden',
                            borderRadius: 2,
                          }}
                        >
                          <Box
                            component="img"
                            src={src}
                            alt={`Page ${index + 1}`}
                            sx={{
                              width: '100%',
                              height: 'auto',
                              display: 'block',
                              objectFit: 'contain',
                            }}
                          ></Box>
                        </Paper>
                      )
                    )
                }

        </Container>
        </>
    )

}