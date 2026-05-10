function SectionHeading({ eyebrow, title, copy, align = 'left' }) {
  const centered = align === 'center'

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-3">{title}</h2>
      {copy ? <p className={`section-copy mt-5 ${centered ? 'mx-auto' : ''}`}>{copy}</p> : null}
    </div>
  )
}

export default SectionHeading
