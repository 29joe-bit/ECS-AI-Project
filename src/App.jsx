import TopicCard from './components/TopicCard';
import TopicSection from './components/TopicSection';

const completedTopics = [
  {
    title: 'Machine Learning',
    status: 'Completed',
    link: '#machine-learning'
  },
  {
    title: 'Training and Bias',
    status: 'Completed',
    link: '#training-bias'
  }
];

const upcomingTopics = ['Neural Networks', 'AI Ethics', 'Computer Vision'];

function App() {
  return (
    <div className="app-shell">
      <header className="hero" id="top">
        <div className="hero-text">
          <p className="eyebrow">ECS AI Project • Iteration 1.1</p>
          <h1>ECS AI Project</h1>
          <p>
            Website template for course topics completed so far: Machine Learning and Training and Bias.
          </p>
          <div className="hero-actions">
            <a href="#topics" className="btn btn-primary">View Topics</a>
            <a href="#future" className="btn btn-ghost">Future Topics</a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="visual-card">
            <span>Student notes placeholder</span>
            <span>Diagram placeholder</span>
            <span>Video placeholder</span>
          </div>
        </div>
      </header>

      <main>
        <section className="section" id="overview">
          <h2>Project Overview</h2>
          <p>
            This layout is organized for easy updates in Replit. Replace placeholders with your own notes,
            diagrams, screenshots, and videos from your source document.
          </p>
        </section>

        <section className="section" id="topics">
          <h2>Topic Navigation</h2>
          <div className="card-grid">
            {completedTopics.map((topic) => (
              <TopicCard key={topic.title} {...topic} />
            ))}
            {upcomingTopics.map((title) => (
              <TopicCard key={title} title={title} status="Coming Soon" />
            ))}
          </div>
        </section>

        <TopicSection
          id="machine-learning"
          title="Machine Learning"
          contentBlocks={[
            'Student notes placeholder',
            'Key term placeholder',
            'Reflection placeholder'
          ]}
        />

        <TopicSection
          id="training-bias"
          title="Training and Bias"
          contentBlocks={[
            'Student notes placeholder',
            'Bias example placeholder',
            'Reflection placeholder'
          ]}
        />

        <section className="section" id="future">
          <h2>Future Expansion</h2>
          <p>Add future AI topics here as they are completed.</p>
          <div className="pill-row">
            {upcomingTopics.map((topic) => (
              <span key={topic} className="pill">{topic} • Coming Soon</span>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>ECS AI Project Template • Iteration 1.1</p>
      </footer>
    </div>
  );
}

export default App;
