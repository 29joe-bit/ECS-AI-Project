function TopicCard({ title, status, link }) {
  const isComplete = status === 'Completed';
  const Wrapper = isComplete && link ? 'a' : 'div';

  return (
    <Wrapper className={`topic-card ${isComplete ? 'complete' : 'soon'}`} href={isComplete ? link : undefined}>
      <p className="status">{status}</p>
      <h3>{title}</h3>
      <p>{isComplete ? 'Open section' : 'Section template will be added later.'}</p>
    </Wrapper>
  );
}

export default TopicCard;
