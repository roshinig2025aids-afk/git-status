
import { useState } from 'react'
import './App.css'

function App() {
  // Login states
  const [showLogin, setShowLogin] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginMessage, setLoginMessage] = useState('')

  // Share thoughts states
  const [thought, setThought] = useState('')
  const [thoughtMessage, setThoughtMessage] = useState('')

  // Find support state
  const [showSupport, setShowSupport] = useState(false)

  // Resources state
  const [showResources, setShowResources] = useState(false)

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (email.trim() && password.trim()) {
      setLoginMessage('Demo login successful! Welcome to SafeSpace.')
    } else {
      setLoginMessage('Please enter your email and password.')
    }
  }

  function handleThoughtSubmit() {
    if (thought.trim()) {
      setThoughtMessage('Your message has been submitted!')
      setThought('')
    } else {
      setThoughtMessage('Please enter a message.')
    }
  }

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">SafeSpace</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#support">Support</a>
        </div>

        <button
          className="login-btn"
          onClick={() => {
            setShowLogin(true)
            setLoginMessage('')
          }}
        >
          Login
        </button>
      </nav>

      {/* LOGIN POPUP */}
      {showLogin && (
        <div className="login-overlay">
          <div className="login-box">

            <button
              className="close-btn"
              onClick={() => setShowLogin(false)}
            >
              ×
            </button>

            <h2>Welcome to SafeSpace</h2>
            <p>Login to continue</p>

            <form onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button type="submit">Login</button>
            </form>

            {loginMessage && <p>{loginMessage}</p>}

            <p className="demo-note">
              Demonstration only. No account is created or verified.
            </p>
          </div>
        </div>
      )}

      {/* HOME SECTION */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>A SPACE THAT LISTENS</h1>

          <h2>
            Your feelings matter.
            <br />
            Your voice matters.
          </h2>

          <p>
            Welcome to SafeSpace, a supportive place where
            you can express yourself, find helpful resources
            and connect with trusted people.
          </p>

          <a href="#support" className="explore-btn">
            Explore Support
          </a>
        </div>

        <div className="hero-card">
          <h2>You are not alone.</h2>
          <p>Your voice deserves to be heard.</p>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about">
        <h2>About SafeSpace</h2>

        <p>
          SafeSpace is designed to provide a welcoming
          digital environment where people can explore
          supportive information and express their thoughts.
        </p>
      </section>

      {/* SUPPORT SECTION */}
      <section id="support" className="support">
        <h2>Our Support Services</h2>

        <div className="support-container">

          {/* SHARE YOUR THOUGHTS */}
          <div className="support-card">
            <h3>Share Your Thoughts</h3>

            <p>
              Express yourself in a supportive space.
            </p>

            <textarea
              placeholder="Write a sample message..."
              value={thought}
              onChange={(e) => setThought(e.target.value)}
            />

            <button onClick={handleThoughtSubmit}>
              Submit
            </button>

            {thoughtMessage && (
              <p>{thoughtMessage}</p>
            )}

            <p className="demo-note">
              Demo only. Messages are not stored or sent.
              Avoid entering private information.
            </p>
          </div>

          {/* FIND SUPPORT */}
          <div className="support-card">
            <h3>Find Support</h3>

            <p>
              Explore ways to find appropriate support.
            </p>

            <button
              onClick={() => setShowSupport(!showSupport)}
            >
              {showSupport ? 'Hide Information' : 'Explore Support'}
            </button>

            {showSupport && (
              <div className="extra-content">
                <p>
                  You can talk to a trusted family member,
                  teacher, college counsellor or another
                  trusted adult.
                </p>
              </div>
            )}
          </div>

          {/* HELPFUL RESOURCES */}
          <div className="support-card">
            <h3>Helpful Resources</h3>

            <p>
              Discover useful information and guidance.
            </p>

            <button
              onClick={() => setShowResources(!showResources)}
            >
              {showResources ? 'Hide Resources' : 'View Resources'}
            </button>

            {showResources && (
              <div className="extra-content">
                <p>Helpful resources:</p>

                <ul>
                  <li>
                    <a
                      href="https://www.who.int/health-topics/mental-health"
                      target="_blank"
                      rel="noreferrer"
                    >
                      WHO Mental Health
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://www.unicef.org/parenting/mental-health"
                      target="_blank"
                      rel="noreferrer"
                    >
                      UNICEF Mental Health
                    </a>
                  </li>
                </ul>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h3>SafeSpace</h3>
        <p>Your feelings matter. Your voice matters.</p>
        <p>© 2026 SafeSpace. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App
