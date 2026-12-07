export default function PlaceholderPage({ title, role }: { title: string; role: string }) {
  return (
    <div className="placeholder-page">
      <p className="placeholder-eyebrow">{role} workspace</p>
      <h1>{title}</h1>
      <p>This is a placeholder for the {title.toLowerCase()} page. Add the real page content here.</p>
      <div className="placeholder-card">
        <h2>{title} overview</h2>
        <p>Dummy content is ready. You can replace this card with tables, forms, filters, or other page elements.</p>
        <button type="button" className="text-button">Example action <span aria-hidden="true">›</span></button>
      </div>
    </div>
  )
}
