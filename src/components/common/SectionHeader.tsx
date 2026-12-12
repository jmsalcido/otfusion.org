export const SectionHeader = ({ title, description }: { title: string; description?: string }) => (
  <div className="heading">
    <hr aria-hidden="true" />
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>
)
