export default function SectionIntro({ number, eyebrow, title, description, align = 'left' }) {
  return (
    <div className={`section-intro section-intro-${align}`}>
      {(number || eyebrow) && (
        <p className="section-eyebrow">
          {number && <span>{number}</span>}
          {eyebrow && <span>{eyebrow}</span>}
        </p>
      )}
      <h2 className="section-heading">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}
