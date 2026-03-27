// src/components/AfricaMap.tsx
import React from 'react';
import { Box, Button } from '@mui/material';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Import marker images properly
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix Leaflet marker icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// African countries coordinates
const africanCountries = [
  { name: 'Nigeria', lat: 9.082, lng: 8.6753 },
  { name: 'Kenya', lat: -1.2921, lng: 36.8219 },
  { name: 'Ghana', lat: 7.9465, lng: -1.0232 },
  { name: 'South Africa', lat: -30.5595, lng: 22.9375 },
  { name: 'Ethiopia', lat: 9.145, lng: 40.4897 },
  { name: 'Uganda', lat: 1.3733, lng: 32.2903 },
  { name: 'Tanzania', lat: -6.369, lng: 34.8888 },
  { name: 'Senegal', lat: 14.4974, lng: -14.4524 },
  { name: 'Ivory Coast', lat: 7.539989, lng: -5.54708 },
  { name: 'Cameroon', lat: 3.848, lng: 11.5021 },
  { name: 'Algeria', lat: 28.0339, lng: 1.6596 },
];

const AfricaMap: React.FC = () => {
  return (
    <Box sx={{ height: 600, width: '100%', mt: 4 }}>
      <MapContainer
  center={[0, 20] as [number, number]}
        zoom={3}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {africanCountries.map((country) => (
          <Marker key={country.name} position={[country.lat, country.lng]}>
            <Popup>
              <strong>{country.name}</strong>
              <br />
              Click to contact students from here!
              <br />

              <Button
                variant="contained"
                size="small"
                href="/contact"
                sx={{ mt: 1 }}
              >
                Contact
              </Button>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </Box>
  );
};

export default AfricaMap;