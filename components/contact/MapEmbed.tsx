export default function MapEmbed() {
  return (
    <div className="map-wrap">
      <iframe
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps?q=Stage+El+Nile+Cairo&output=embed"
        title="Stage Restaurant location on Google Maps"
      />
    </div>
  )
}
