export default function Marquee() {
  const items = ['COFFEE', 'CULTURE', 'CRAFT', 'COMMUNITY', 'AROMA', 'PASSION', 'RITUAL', 'BLEND']
  
  const renderItems = () => items.map((item, i) => (
    <span key={i} className="marquee-item">
      <span className="marquee-dot" />
      {item}
    </span>
  ))

  return (
    <div className="marquee">
      <div className="marquee-track">
        {renderItems()}
        {renderItems()}
      </div>
    </div>
  )
}
