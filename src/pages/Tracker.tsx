import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// 🧊 Icono de refrigerador
const fridgeIcon = new L.Icon({
  iconUrl: "/fridge.svg", // o /fridge.png si usas PNG
  iconSize: [45, 45],
  iconAnchor: [22, 45],
  popupAnchor: [0, -40],
});

// 📍 Datos simulados de refrigeradores
const refrigerators = [
  {
    id: 1,
    name: "Refrigerador Vertical 450L",
    status: "Funcionando correctamente",
    bags: 20,
    position: [19.4326, -99.1332], // CDMX centro
  },
  {
    id: 2,
    name: "Refrigerador Horizontal 300L",
    status: "Revisión pendiente (último mantenimiento hace 3 días)",
    bags: 8,
    position: [19.4376, -99.1572], // Reforma
  },
  {
    id: 3,
    name: "Refrigerador Compacto 200L",
    status: "Operando sin problemas",
    bags: 12,
    position: [19.4401, -99.1211], // Morelos
  },
];

export default function Tracker() {
  const [isOpen, setIsOpen] = useState(true);

  // 🔘 Si el mapa está cerrado, solo muestro un botón para volver a abrirlo
  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        style={{
          padding: "8px 14px",
          borderRadius: "999px",
          border: "1px solid #4b5563",
          backgroundColor: "#111827",
          color: "white",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: 500,
          margin: "16px",
        }}
      >
        Ver mapa
      </button>
    );
  }

  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        width: "100%",
        padding: 0,
        margin: 0,
      }}
    >
      {/* ❌ Botón para cerrar el mapa */}
      <button
        type="button"
        onClick={() => setIsOpen(false)}
        style={{
          position: "absolute",
          zIndex: 1000,
          top: 16,
          right: 16,
          padding: "6px 10px",
          borderRadius: "999px",
          border: "none",
          backgroundColor: "white",
          boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
          cursor: "pointer",
          fontSize: "13px",
          fontWeight: 600,
        }}
      >
        ✕ Cerrar mapa
      </button>

      <MapContainer
        center={[19.4326, -99.1332]}
        zoom={14}
        style={{ height: "100%", width: "100%" }}
      >
        {/* 🗺️ Mapa oscuro elegante */}
        <TileLayer url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png" />

        {/* Marcadores dinámicos */}
        {refrigerators.map((ref) => (
          <Marker key={ref.id} position={ref.position} icon={fridgeIcon}>
            <Popup>
              <div style={{ minWidth: "220px" }}>
                <h2
                  style={{
                    margin: 0,
                    fontSize: "16px",
                    fontWeight: "bold",
                    marginBottom: "4px",
                  }}
                >
                  {ref.name}
                </h2>

                <p style={{ margin: 0, fontSize: "13px" }}>
                  <strong>Estado:</strong> {ref.status}
                </p>

                <p style={{ margin: "4px 0 8px 0", fontSize: "13px" }}>
                  <strong>Bolsas disponibles:</strong> {ref.bags}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap",
                    marginTop: "4px",
                  }}
                >
                  <button
                    type="button"
                    style={{
                      padding: "6px 10px",
                      fontSize: "12px",
                      borderRadius: "6px",
                      border: "none",
                      cursor: "pointer",
                      backgroundColor: "#2563eb",
                      color: "white",
                      fontWeight: 500,
                    }}
                  >
                    Registro de mantenimiento
                  </button>

                  <button
                    type="button"
                    style={{
                      padding: "6px 10px",
                      fontSize: "12px",
                      borderRadius: "6px",
                      border: "1px solid #4b5563",
                      backgroundColor: "#111827",
                      color: "white",
                      cursor: "pointer",
                      fontWeight: 500,
                    }}
                  >
                    Editar refrigerador
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
