export function InspoSection({
  id,
  index,
  title,
  children,
  leftContent,
  headerMeta,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
  leftContent?: React.ReactNode;
  headerMeta?: string;
}) {
  return (
    <section id={id} className={`inspo-section panel inspo-section-${id}`}>
      <div className="inspo-section-inner">
        <header className="inspo-section-header">
          <div className="inspo-section-index">
            <span aria-hidden="true" />
            <span>{index}</span>
          </div>
          <div className="inspo-section-heading-row">
            <h2 className="inspo-title">{title}</h2>
            {headerMeta && <span className="inspo-section-meta">{headerMeta}</span>}
          </div>
        </header>
        <div className={`inspo-section-body ${leftContent ? "has-aside" : ""}`}>
          {leftContent && <aside className="inspo-section-left">{leftContent}</aside>}
          <div className="inspo-section-right">{children}</div>
        </div>
      </div>
    </section>
  );
}
