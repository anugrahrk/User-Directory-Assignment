import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { useUserStore } from '../store/userFetch'
import L from 'leaflet'
import { useEffect } from 'react'
import './MapView.css'

// Fix default marker icon issue with webpack/vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
})

// Custom marker icons
const defaultIcon = new L.Icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
})

const activeIcon = new L.DivIcon({
    className: 'custom-marker-active',
    html: `<div class="marker-pin active">
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="42" viewBox="0 0 24 30" fill="#4a7cff">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 9 12 18 12 18s12-9 12-18C24 5.37 18.63 0 12 0zm0 16a4 4 0 110-8 4 4 0 010 8z"/>
    </svg>
  </div>`,
    iconSize: [32, 42],
    iconAnchor: [16, 42],
    popupAnchor: [0, -42],
})

const FlyToUser = () => {
    const map = useMap()
    const selectedUser = useUserStore((s) => s.selectedUser)

    useEffect(() => {
        if (selectedUser) {
            const lat = parseFloat(selectedUser.address.geo.lat)
            const lng = parseFloat(selectedUser.address.geo.lng)
            map.flyTo([lat, lng], 6, {
                duration: 1.5,
            })
        }
    }, [selectedUser, map])

    return null
}

const MapView = () => {
    const users = useUserStore((s) => s.users)
    const searchTerm = useUserStore((s) => s.searchTerm)
    const selectedUser = useUserStore((s) => s.selectedUser)
    const setSelectedUser = useUserStore((s) => s.setSelectedUser)

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const defaultCenter: [number, number] = [20.5937, 78.9629] // India

    return (
        <div className="map-wrapper">
            <MapContainer
                center={defaultCenter}
                zoom={3}
                className="map-container"
                zoomControl={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <FlyToUser />
                {filteredUsers.map((user) => {
                    const lat = parseFloat(user.address.geo.lat)
                    const lng = parseFloat(user.address.geo.lng)
                    const isSelected = selectedUser?.id === user.id
                    const initials = user.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()
                        .slice(0, 2)

                    return (
                        <Marker
                            key={user.id}
                            position={[lat, lng]}
                            icon={isSelected ? activeIcon : defaultIcon}
                            eventHandlers={{
                                click: () => setSelectedUser(user),
                            }}
                        >
                            <Popup className="custom-popup">
                                <div className="popup-content">
                                    <div className="popup-avatar">{initials}</div>
                                    <div className="popup-info">
                                        <div className="popup-name">{user.name}</div>
                                        <div className="popup-city">{user.address.city}</div>
                                    </div>
                                </div>
                            </Popup>
                        </Marker>
                    )
                })}
            </MapContainer>
        </div>
    )
}

export default MapView
