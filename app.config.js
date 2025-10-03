// app.config.js
import 'dotenv/config';

export default ({ config }) => {
  return {
    ...config,
    expo: {
      ...config.expo,
      ios: {
        ...(config.expo?.ios || {}),
        bundleIdentifier: "com.seuusuario.seuapp", 
        infoPlist: {
          NSLocationWhenInUseUsageDescription: "Precisamos da sua localização para mostrar no mapa",
          ...(config.expo?.ios?.infoPlist || {}),
        },
        config: {
          ...(config.expo?.ios?.config || {}),
          googleMapsApiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY,
        },
      },
      android: {
        ...(config.expo?.android || {}),
        package: "com.seuusuario.seuapp", 
        permissions: ["ACCESS_FINE_LOCATION", "ACCESS_COARSE_LOCATION"],
        config: {
          ...(config.expo?.android?.config || {}),
          googleMaps: {
            apiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY,
          },
        },
      },
      extra: {
        googleMapsApiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY,
      },
    },
  };
};
