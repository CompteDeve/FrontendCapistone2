// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import 'leaflet/dist/leaflet.css';
// import L from 'leaflet';

// // Fix pour les icônes Leaflet en Next.js
// delete (L.Icon.Default.prototype as any)._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
//   iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
//   shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
// });

// interface MapProps {
//   lat: number;
//   lon: number;
//   quartier: string;
// }

// const Map = ({ lat, lon, quartier }: MapProps) => {
//   return (
//     <MapContainer
//       center={[lat, lon]}
//       zoom={14}
//       style={{ height: '300px', width: '100%', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
//     >
//       <TileLayer
//         attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//       />
//       <Marker position={[lat, lon]}>
//         <Popup>{quartier}</Popup>
//       </Marker>
//     </MapContainer>
//   );
// };

// export default Map;




import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix pour les icônes Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface POI {
  type: string;
  lat: number;
  lon: number;
  name: string;
}

interface MapProps {
  lat: number;
  lon: number;
  quartier: string;
  pois?: POI[];
}

const getIcon = (type: string) => {
  const icons: Record<string, string> = {
    school: 'https://cdn-icons-png.flaticon.com/512/2942/2942804.png',
    mosque: 'https://cdn-icons-png.flaticon.com/512/3132/3132693.png',
    shop: 'https://cdn-icons-png.flaticon.com/512/814/814513.png',
  };
  return L.icon({
    iconUrl: icons[type] || icons.shop,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30],
  });
};

const Map = ({ lat, lon, quartier, pois }: MapProps) => {
  return (
    <MapContainer
      center={[lat, lon]}
      zoom={15}
      style={{ height: '300px', width: '100%', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {/* Marqueur du quartier */}
      <Marker position={[lat, lon]}>
        <Popup>{quartier}</Popup>
      </Marker>
      {/* Points d'intérêt */}
      {pois?.map((poi, idx) => (
        <Marker key={idx} position={[poi.lat, poi.lon]} icon={getIcon(poi.type)}>
          <Popup>{poi.name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default Map;