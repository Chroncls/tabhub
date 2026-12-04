
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">TAB<span>HUB</span></div>

        <nav>
          <a className="active" href="#">Home</a>
          <a href="#games">Games</a>
          <a href="#social">Social</a>
          <a href="#extension">Extension</a>
        </nav>

        <div className="nav-actions">
          <button className="login">Log in</button>
          <button className="signup">Sign up</button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">YOUR WORLD. YOUR GAMES.</div>
            <h1>PLAY MORE.<br /><span>CONNECT MORE.</span></h1>
            <p>
              Your games, friends and competition.
              Everything you need, all in one hub.
            </p>
            <div className="hero-buttons">
              <a href="#games" className="primary-btn">Explore games →</a>
              <button className="secondary-btn">Play as guest</button>
            </div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="hero-symbol">T<span>H</span></div>
            <div className="floating-card card-one">♟ CHESS</div>
            <div className="floating-card card-two">⚡ WIKIRACE</div>
            <div className="floating-card card-three">🎮 BATTLE ROYALE</div>
          </div>
        </section>

        <section className="games" id="games">
          <div className="section-heading">
            <div>
              <div className="eyebrow">PICK YOUR CHALLENGE</div>
              <h2>THE GAME HUB</h2>
            </div>
            <span>03 GAMES</span>
          </div>

          <div className="game-grid">
            <article className="game-card chess">
              <div className="game-icon">♟</div>
              <span className="game-tag">STRATEGY</span>
              <h3>CHESS</h3>
              <p>Challenge your mind. Play against AI or other players.</p>
              <button>Play now →</button>
            </article>

            <article className="game-card wiki">
              <div className="game-icon">W</div>
              <span className="game-tag">KNOWLEDGE</span>
              <h3>WIKIRACE</h3>
              <p>Race through Wikipedia. Reach the destination first.</p>
              <button>Play now →</button>
            </article>

            <article className="game-card battle">
              <div className="game-icon">⚔</div>
              <span className="game-tag">ACTION</span>
              <h3>BATTLE ROYALE</h3>
              <p>Enter the arena. Survive and become the last one standing.</p>
              <button>Play now →</button>
            </article>
          </div>
        </section>

        <section className="social" id="social">
          <div>
            <div className="eyebrow">MORE THAN JUST GAMES</div>
            <h2>YOUR PEOPLE.<br /><span>YOUR COMMUNITY.</span></h2>
            <p>Meet friends, join rooms, compete and stay connected.</p>
          </div>
          <div className="social-panel">
            <div className="online-dot"></div>
            <strong>THE COMMUNITY</strong>
            <p>Friends · Multiplayer · Rankings · Chat</p>
            <span>YOUR NEXT GAME STARTS HERE.</span>
          </div>
        </section>

        <section className="extension" id="extension">
          <div className="eyebrow">TAKE TABHUB WITH YOU</div>
          <h2>YOUR BROWSER.<br /><span>YOUR PLAYGROUND.</span></h2>
          <p>Bring TabHub into your Chrome browser with our extension.</p>
          <button className="primary-btn">Discover the extension →</button>
        </section>
      </main>

      <footer>
        <div className="logo">TAB<span>HUB</span></div>
        <p>PLAY. CONNECT. COMPETE.</p>
        <span>© 2026 TABHUB</span>
      </footer>
    </div>
  )
}

export default App
