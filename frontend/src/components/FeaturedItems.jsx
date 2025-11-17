import React from 'react';
import {
    Container,
    Grid,
    Card,
    CardMedia,
    CardContent,
    Typography,
    Box,
    Tabs,
    Tab,
    IconButton,
    Avatar
} from '@mui/material';
import { LocationOn, Star, FavoriteBorder, Schedule } from '@mui/icons-material';

// Import images
import img1 from '../assets/imgHome1.jpg';
import img2 from '../assets/imgHome2.jpg';
import img3 from '../assets/imgHome3.jpg';
import img4 from '../assets/imgHome4.jpg';

const items = [
    {
        location: 'Agadir',
        title: 'Discover The East of Morocco : Ouarzazate – Erfoud – Merzouga',
        rating: 5,
        reviews: 2,
        price: 160.00,
        duration: 'full day',
        image: img1,
    },
    {
        location: 'Marrakech',
        title: 'Shared trip from marrakech to Oukaimden',
        rating: 5,
        reviews: 3,
        price: 30.00,
        duration: '5 hours',
        image: img2,
    },
    {
        location: 'Marrakech',
        title: 'Start in Agadir end in Marrakech',
        rating: 5,
        reviews: 3,
        price: 633.00,
        duration: 'full day',
        image: img3,
    },
    {
        location: 'Marrakech',
        title: 'ri7la marrakech',
        rating: 0,
        reviews: 'No',
        price: 50.00,
        duration: '5',
        image: img4,
    },
];

const FeaturedItems = () => {
    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <Container sx={{ py: 4 }}>
            <Typography variant="h4" component="h2" gutterBottom align="center" sx={{ fontWeight: 'bold', color: '#192a56' }}>
                Accomodations, Tours & Activities
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                <Tabs value={value} onChange={handleChange} indicatorColor="primary" textColor="primary">
                    <Tab label="Tour" />
                    <Tab label="Activity" />
                    <Tab label="Rental" />
                </Tabs>
            </Box>
            <Grid container spacing={4}>
                {items.map((item, index) => (
                    <Grid item key={index} xs={12} sm={6} md={3}>
                        <Card sx={{ borderRadius: '16px' }}>
                            <Box sx={{ position: 'relative' }}>
                                <CardMedia
                                    component="img"
                                    height="200"
                                    image={item.image}
                                    alt={item.title}
                                />
                                <IconButton sx={{ position: 'absolute', top: 8, right: 8, color: 'white', backgroundColor: 'rgba(0, 0, 0, 0.3)' }}>
                                    <FavoriteBorder />
                                </IconButton>
                                <Avatar sx={{ position: 'absolute', bottom: -15, right: 15, width: 30, height: 30, border: '2px solid white' }} />
                            </Box>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', mb: 1, mt: 1 }}>
                                    <LocationOn sx={{ fontSize: 16, mr: 0.5 }} />
                                    <Typography variant="body2">{item.location}</Typography>
                                </Box>
                                <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 'bold', minHeight: '64px' }}>
                                    {item.title}
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <Star sx={{ color: '#ffb400', fontSize: 16, mr: 0.5 }} />
                                    <Typography variant="body2" sx={{ fontWeight: 'bold', mr: 0.5 }}>{item.rating}</Typography>
                                    <Typography variant="body2" color="text.secondary">({item.reviews} {item.reviews === 1 ? 'Review' : 'Reviews'})</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f0f0f0', pt: 2 }}>
                                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                        From €{item.price.toFixed(2)}
                                    </Typography>
                                    <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
                                        <Schedule sx={{ fontSize: 16, mr: 0.5 }} />
                                        <Typography variant="body2">{item.duration}</Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default FeaturedItems;
