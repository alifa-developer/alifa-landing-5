"use client";

import { useJsApiLoader, type Libraries } from "@react-google-maps/api";
import config from "@/types/Config";


// Must be a stable reference: a new array each render makes the loader think
// options changed and reload the Maps script ("LoadScript has been reloaded").
const GOOGLE_MAPS_LIBRARIES: Libraries = ["places"];

export const useGoogleMapsLoader = () => {
  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: config.mapKey,
    libraries: GOOGLE_MAPS_LIBRARIES,
    language: "en",
  });

  return { isLoaded, loadError };
};
