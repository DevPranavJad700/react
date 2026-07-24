import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import "./App.css";

function App() {
  const cards = [
    {
      badge: "Layout",
      title: "Structure the page with components",
      description:
        "Split the interface into header, hero, cards, and footer so every part stays easy to read and reuse.",
      image: heroImg,
      alt: "Abstract layered design",
    },
    {
      badge: "React",
      title: "Pass data through props",
      description:
        "The card component receives its title, copy, and image as props so you can render many variants from one source.",
      image: reactLogo,
      alt: "React logo",
    },
    {
      badge: "Vite",
      title: "Keep feedback fast while you edit",
      description:
        "Vite reloads quickly, which makes it easier to iterate on spacing, color, and hierarchy without losing flow.",
      image: viteLogo,
      alt: "Vite logo",
    },
  ];

  return (
    <div className="page-shell">
      <Header />

      <main className="page-main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Tailwind props practice</p>
            <h1 id="hero-title">
              Build a polished React landing page with props
            </h1>
            <p className="hero-text">
              This version turns the starter into a complete one-page experience
              with a reusable card component, a clear visual hierarchy, and a
              responsive header and footer.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#features">
                Explore cards
              </a>
              <a className="btn btn-secondary" href="#footer">
                Jump to footer
              </a>
            </div>

            <dl className="hero-stats">
              <div>
                <dt>Components</dt>
                <dd>3</dd>
              </div>
              <div>
                <dt>Sections</dt>
                <dd>4</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Props</dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual">
            <div className="hero-frame">
              <img src={heroImg} alt="Abstract layered card art" />
            </div>
            <div className="floating-note">
              <span>Responsive layout</span>
              <strong>Ready for desktop and mobile</strong>
            </div>
          </div>
        </section>

        <section className="section-header" id="features">
          <p className="eyebrow">Feature cards</p>
          <h2>One component, three different stories</h2>
          <p>
            Each card uses the same layout, but the props change the content,
            image, and emphasis so the UI stays consistent without feeling
            repetitive.
          </p>
        </section>

        <section className="card-grid" aria-label="Feature cards">
          {cards.map((card) => (
            <Card key={card.title} {...card} />
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
