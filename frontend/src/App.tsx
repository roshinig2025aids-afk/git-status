
import './App.css'

function App() {
  return (
    <div className="app">

      <nav className="navbar">
        <h2 className="logo">SafeSpace</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#support">Support</a>
        </div>

        <button className="login-btn">Login</button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">A SPACE THAT LISTENS</p>

          <h1>
            Your feelings matter.
            <br />
            Your voice matters.
          </h1>

          <p className="description">
            Welcome to SafeSpace, a supportive place where
            you can express yourself, find helpful resources
            and connect with trusted people.
          </p>

          <a href="#support" className="primary-btn">
            Explore Support
          </a>
        </div>

        <div className="hero-card">
          <div className="heart">♡</div>
          <h2>You are not alone.</h2>
          <p>
            Every voice deserves to be heard.
            Every person deserves support.
          </p>
        </div>
      </section>

      <section className="about" id="about">
        <p className="tagline">ABOUT US</p>
        <h2>A little space for everyone.</h2>

        <p>
          SafeSpace is designed to make asking for support
          easier through a welcoming and respectful
          digital environment.
        </p>
      </section>

      <section className="support" id="support">
        <p className="tagline">WHAT WE OFFER</p>
        <h2>How can we support you?</h2>

        <div className="cards">

          <div className="card">
            <span>💬</span>
            <h3>Share Your Thoughts</h3>
            <p>
              Express your concerns in a respectful
              and supportive environment.
            </p>
          </div>

          <div className="card">
            <span>🤝</span>
            <h3>Find Support</h3>
            <p>
              Connect with approved supporters
              and find helpful guidance.
            </p>
          </div>

          <div className="card">
            <span>🌱</span>
            <h3>Helpful Resources</h3>
            <p>
              Explore useful resources and
              information for everyday wellbeing.
            </p>
          </div>

        </div>
      </section>

      <footer>
        <h2>SafeSpace</h2>
        <p>A place to express. A place to be heard.</p>
        <p>© 2026 SafeSpace. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App
