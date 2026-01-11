export const COLORS = {
  primary: '#1E90FF', // Azul dodger brillante
  secondary: '#00BFFF', // Azul cielo profundo
  accent: '#87CEEB', // Azul cielo claro
  background: '#E0FFFF', // Azul claro para fondo
  text: '#000080', // Azul marino para texto
  border: '#4682B4', // Azul acero para bordes
};

export const MAP_CONFIG = {
  initialRegion: {
    latitude: -34.6037, // Buenos Aires como ejemplo, cambiar según ubicación
    longitude: -58.3816,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  },
  routeColor: '#FF4500', // Naranja rojizo para rutas
  customMapStyle: [
    {
      "featureType": "poi",
      "elementType": "labels",
      "stylers": [
        {
          "visibility": "off"
        }
      ]
    },
    {
      "featureType": "poi.business",
      "stylers": [
        {
          "visibility": "off"
        }
      ]
    },
    {
      "featureType": "transit",
      "elementType": "labels",
      "stylers": [
        {
          "visibility": "off"
        }
      ]
    },
    {
      "featureType": "landscape.man_made",
      "elementType": "labels",
      "stylers": [
        {
          "visibility": "off"
        }
      ]
    }
  ],
};

export const STORAGE_KEYS = {
  FRIENDS: 'friends',
  ROUTES: 'routes',
  SETTINGS: 'settings',
};