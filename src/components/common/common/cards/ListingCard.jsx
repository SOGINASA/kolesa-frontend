import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
} from '@mui/material';
import { Favorite, FavoriteBorder, LocationOn } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { formatPrice, formatMileage } from '../../utils/formatters';

const ListingCard = ({ listing }) => {
  const [isFavorite, setIsFavorite] = React.useState(false);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    // TODO: API call to add/remove favorite
  };

  return (
    <Card 
      component={Link} 
      to={`/listing/${listing.id}`}
      sx={{ 
        textDecoration: 'none',
        '&:hover': { transform: 'translateY(-2px)' },
        transition: 'transform 0.2s ease-in-out'
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="200"
          image={listing.main_image_url || '/placeholder-car.jpg'}
          alt={listing.title}
        />
        <IconButton
          sx={{ position: 'absolute', top: 8, right: 8 }}
          onClick={handleFavoriteClick}
        >
          {isFavorite ? <Favorite color="error" /> : <FavoriteBorder />}
        </IconButton>
        {listing.is_featured && (
          <Chip
            label="VIP"
            color="warning"
            size="small"
            sx={{ position: 'absolute', top: 8, left: 8 }}
          />
        )}
      </Box>
      
      <CardContent>
        <Typography variant="h6" component="h3" noWrap>
          {listing.title}
        </Typography>
        
        <Typography variant="h5" color="primary" fontWeight="bold">
          {formatPrice(listing.price, listing.currency_code)}
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
          <Chip label={listing.year} size="small" variant="outlined" />
          <Chip 
            label={formatMileage(listing.mileage)} 
            size="small" 
            variant="outlined" 
          />
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
          <LocationOn fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            {listing.city_name}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ListingCard;