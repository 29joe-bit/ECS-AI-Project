function TopicSection({ id, title, contentBlocks }) {
  return (
    <section className="section topic-section" id={id}>
      <div className="section-heading">
        <h2>{title}</h2>
        <a href="#top">Back to top</a>
      </div>

      <div className="note-grid">
        {contentBlocks.map((block) => (
          <article key={block} className="note-card">
            <h3>{block}</h3>
            <p>Replace this card with text from your source document.</p>
          </article>
        ))}
      </div>

      <div className="media-grid">
        <div className="media-card">Image placeholder</div>
        <div className="media-card">Diagram placeholder</div>
        <div className="media-card">Video placeholder</div>
      </div>
    </section>
  );
}

export default TopicSection;
