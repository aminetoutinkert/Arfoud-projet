import React from 'react';
import {
    Container,
    Grid,
    Card,
    CardActionArea,
    CardMedia,
    CardContent,
    Typography,
    Box
} from '@mui/material';

// Import images
import img1 from '../assets/imgHome1.jpg';
import img2 from '../assets/imgHome2.jpg';
import img3 from '../assets/imgHome3.jpg';
import img4 from '../assets/imgHome4.jpg';
import img5 from '../assets/imgHome5.jpg';

const destinations = [
    { name: 'Agadir', tours: '1 Activity, 4 Tours', image: img1 },
    { name: 'Marrakech', tours: '4 Tours', image: img2 },
    { name: 'Fes', tours: '1 Tour', image: img3 },
    { name: 'Casablanca', tours: '1 Tour', image: img4 },
    { name: 'Tangier', tours: '2 Tours', image: img5 },
    { name: 'Rabat', tours: '3 Tours', image: img1 }, // Reusing img1
];

const TopDestinations = () => {
    return (
        <Container sx={{ py: 4 }}>
            <Typography variant="h4" component="h2" gutterBottom align="center" sx={{ fontWeight: 'bold', color: '#192a56' }}>
                Morocco's Top destinations
            </Typography>
            <Grid container spacing={4}>
                {destinations.map((destination) => (
                    <Grid item key={destination.name} xs={12} sm={6} md={4}>
                        <Card sx={{ borderRadius: '16px', position: 'relative' }}>
                            <CardActionArea>
                                <CardMedia
                                    component="img"
                                    height="200"
                                    image={destination.image}
                                    alt={destination.name}
                                    sx={{ filter: 'brightness(0.8)' }}
                                />
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        width: '100%',
                                        color: 'white',
                                        padding: '16px',
                                        boxSizing: 'border-box',
                                        textAlign: 'left',
                                    }}
                                >
                                    <Typography variant="h5" component="div" sx={{ fontWeight: 'bold' }}>
                                        {destination.name}
                                    </Typography>
                                    <Typography variant="body2">
                                        {destination.tours}
                                    </Typography>
                                </Box>
                            </CardActionArea>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default TopDestinations;
