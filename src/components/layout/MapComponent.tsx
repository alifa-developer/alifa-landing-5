"use client";

import { useGoogleMapsLoader } from "@/hooks/useGoogleMapsLoader";
import config from "@/types/Config";
import { GoogleMap, Libraries, Marker, useJsApiLoader } from "@react-google-maps/api";

const defaultMapContainerStyle = {
  width: "100%",
  height: "360px",
};

const defaultProps = {
  center: {
    lat: 39.912497254542274,
    lng: 116.45825740861099,
  },
  zoom: 11,
};

const MapComponent = () => {
  const { isLoaded } = useGoogleMapsLoader();
  // Reserve the map's height while the script loads to avoid a layout shift.
  if (!isLoaded) {
    return <div className="w-full h-[360px] md:h-[436px] lg:h-[700px] bg-grey-5" />;
  }

  return (
    <div className="w-full h-[360px] md:h-[436px] lg:h-[700px]">
      <GoogleMap
          mapContainerStyle={{ width: "100%", height: "100%" }}
        center={defaultProps.center}
        zoom={defaultProps.zoom}
        options={{
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: false,
          zoomControlOptions: {
            position: window && window?.google?.maps.ControlPosition.TOP_LEFT,
          },
        }}
        
      >
        <Marker
            position={defaultProps.center}
            icon={{
              url: `/about/Location.svg`,
              scaledSize: new window.google.maps.Size(50, 50),
            }}
            // onMouseOver={() => setHoverMarker(true)}
            // onMouseOut={() => setHoverMarker(false)}
          ></Marker>
      </GoogleMap>
    </div>
  );
};

export { MapComponent };
