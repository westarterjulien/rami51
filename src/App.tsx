import { motion } from 'framer-motion';
import './App.css';

// Navbar Component
const Navbar = () => (
  <nav className="navbar">
    <div className="navbar-container">
      <div className="logo">
        <div className="logo-cards">
          <span className="logo-card spade">♠</span>
          <span className="logo-card heart">♥</span>
        </div>
        <span className="logo-text">Rami 51</span>
      </div>
      <div className="nav-links">
        <a href="#features">Fonctionnalités</a>
        <a href="#rules">Règles</a>
        <a href="#preview">Aperçu</a>
        <a href="http://localhost:5173" className="btn-play" target="_blank" rel="noopener noreferrer">
          <span className="btn-icon">♦</span>
          Jouer
        </a>
      </div>
    </div>
  </nav>
);

// Hero Section
const HeroSection = () => (
  <section className="hero">
    <div className="hero-bg">
      <div className="felt-texture"></div>
      <div className="hero-glow"></div>
    </div>

    <div className="hero-content">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="hero-text"
      >
        <div className="hero-badge">
          <span>♠</span> Jeu de cartes en ligne <span>♠</span>
        </div>
        <h1>
          <span className="gold">Rami 51</span>
        </h1>
        <p className="hero-subtitle">
          Le jeu de cartes classique revisité. Formez vos combinaisons,
          atteignez 51 points et battez vos adversaires !
        </p>
        <div className="hero-buttons">
          <a href="http://localhost:5173" className="btn btn-gold" target="_blank" rel="noopener noreferrer">
            <span>♦</span> Jouer gratuitement
          </a>
          <a href="#rules" className="btn btn-outline">
            Voir les règles
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="hero-cards-display"
      >
        <div className="cards-fan">
          <div className="playing-card card-1">
            <div className="card-inner">
              <span className="card-corner top">A<br/>♠</span>
              <span className="card-suit black">♠</span>
              <span className="card-corner bottom">A<br/>♠</span>
            </div>
          </div>
          <div className="playing-card card-2">
            <div className="card-inner red">
              <span className="card-corner top">K<br/>♥</span>
              <span className="card-suit red">♥</span>
              <span className="card-corner bottom">K<br/>♥</span>
            </div>
          </div>
          <div className="playing-card card-3">
            <div className="card-inner">
              <span className="card-corner top">Q<br/>♣</span>
              <span className="card-suit black">♣</span>
              <span className="card-corner bottom">Q<br/>♣</span>
            </div>
          </div>
          <div className="playing-card card-4">
            <div className="card-inner red">
              <span className="card-corner top">J<br/>♦</span>
              <span className="card-suit red">♦</span>
              <span className="card-corner bottom">J<br/>♦</span>
            </div>
          </div>
          <div className="playing-card card-5">
            <div className="card-inner">
              <span className="card-corner top">10<br/>♠</span>
              <span className="card-suit black">♠</span>
              <span className="card-corner bottom">10<br/>♠</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>

    <div className="hero-stats">
      <div className="stat-card">
        <span className="stat-icon">♠</span>
        <span className="stat-number">1000+</span>
        <span className="stat-label">Joueurs</span>
      </div>
      <div className="stat-card">
        <span className="stat-icon">♥</span>
        <span className="stat-number">5000+</span>
        <span className="stat-label">Parties</span>
      </div>
      <div className="stat-card">
        <span className="stat-icon">♦</span>
        <span className="stat-number">24/7</span>
        <span className="stat-label">Disponible</span>
      </div>
      <div className="stat-card">
        <span className="stat-icon">♣</span>
        <span className="stat-number">100%</span>
        <span className="stat-label">Gratuit</span>
      </div>
    </div>
  </section>
);

// Features Section
const features = [
  {
    icon: '♠',
    title: 'Multijoueur',
    description: 'Affrontez de vrais joueurs en temps réel dans des parties palpitantes.',
  },
  {
    icon: '♥',
    title: 'Contre l\'IA',
    description: 'Entraînez-vous contre notre intelligence artificielle adaptative.',
  },
  {
    icon: '♦',
    title: 'Classement ELO',
    description: 'Grimpez dans le classement et prouvez que vous êtes le meilleur.',
  },
  {
    icon: '♣',
    title: 'Entre amis',
    description: 'Invitez vos amis et créez des parties privées.',
  },
];

const FeaturesSection = () => (
  <section id="features" className="features">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-header"
      >
        <div className="section-badge">♦ ♦ ♦</div>
        <h2>Fonctionnalités</h2>
        <p>Tout ce qu'il faut pour des parties mémorables</p>
      </motion.div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="feature-card"
          >
            <div className={`feature-icon ${index % 2 === 0 ? 'black' : 'red'}`}>
              {feature.icon}
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// Rules Section
const rules = [
  {
    step: '1',
    title: 'Distribution',
    description: 'Chaque joueur reçoit 14 cartes. Le reste forme la pioche.',
  },
  {
    step: '2',
    title: 'Piocher',
    description: 'À votre tour, piochez une carte de la pioche ou de la défausse.',
  },
  {
    step: '3',
    title: 'Combinaisons',
    description: 'Formez des brelans (3+ cartes même valeur) ou des suites (3+ cartes même couleur qui se suivent).',
  },
  {
    step: '4',
    title: 'Poser 51 points',
    description: 'Vous devez atteindre 51 points minimum pour poser vos premières combinaisons.',
  },
  {
    step: '5',
    title: 'Gagner',
    description: 'Le premier joueur à se débarrasser de toutes ses cartes remporte la partie !',
  },
];

const RulesSection = () => (
  <section id="rules" className="rules">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-header"
      >
        <div className="section-badge">♠ ♥ ♦ ♣</div>
        <h2>Règles du jeu</h2>
        <p>Apprenez à jouer en 5 étapes</p>
      </motion.div>

      <div className="rules-container">
        {rules.map((rule, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rule-card"
          >
            <div className="rule-number">{rule.step}</div>
            <div className="rule-content">
              <h3>{rule.title}</h3>
              <p>{rule.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// Preview Section
const PreviewSection = () => (
  <section id="preview" className="preview">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-header light"
      >
        <div className="section-badge gold">♦ ♦ ♦</div>
        <h2>Aperçu du jeu</h2>
        <p>Une interface élégante et intuitive</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="game-table"
      >
        <div className="table-felt">
          <div className="table-border">
            <div className="table-inner">
              {/* Zone adversaire */}
              <div className="opponent-area">
                <div className="opponent-cards">
                  {[...Array(7)].map((_, i) => (
                    <div key={i} className="card-back" style={{ '--i': i } as React.CSSProperties}></div>
                  ))}
                </div>
                <div className="opponent-info">
                  <span className="opponent-name">Adversaire</span>
                  <span className="opponent-count">7 cartes</span>
                </div>
              </div>

              {/* Zone centrale */}
              <div className="center-area">
                <div className="deck-area">
                  <div className="deck">
                    <div className="card-back deck-card"></div>
                    <div className="card-back deck-card"></div>
                    <div className="card-back deck-card"></div>
                  </div>
                  <span className="deck-label">Pioche</span>
                </div>
                <div className="discard-area">
                  <div className="discard-card">
                    <span className="card-value red">7</span>
                    <span className="card-suit-small red">♥</span>
                  </div>
                  <span className="deck-label">Défausse</span>
                </div>
              </div>

              {/* Zone combinaisons */}
              <div className="melds-area">
                <div className="meld">
                  <div className="mini-card"><span className="black">Q♠</span></div>
                  <div className="mini-card"><span className="red">Q♥</span></div>
                  <div className="mini-card"><span className="red">Q♦</span></div>
                </div>
                <div className="meld">
                  <div className="mini-card"><span className="black">5♣</span></div>
                  <div className="mini-card"><span className="black">6♣</span></div>
                  <div className="mini-card"><span className="black">7♣</span></div>
                  <div className="mini-card"><span className="black">8♣</span></div>
                </div>
              </div>

              {/* Main du joueur */}
              <div className="player-hand">
                {['A♠', 'K♥', 'Q♦', 'J♣', '10♠', '9♥', '8♦'].map((card, i) => (
                  <div key={i} className="hand-card" style={{ '--i': i } as React.CSSProperties}>
                    <span className={card.includes('♥') || card.includes('♦') ? 'red' : 'black'}>
                      {card}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

// CTA Section
const CTASection = () => (
  <section className="cta">
    <div className="cta-bg">
      <div className="cta-pattern"></div>
    </div>
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="cta-content"
      >
        <div className="cta-cards">
          <span className="cta-card">♠</span>
          <span className="cta-card red">♥</span>
          <span className="cta-card red">♦</span>
          <span className="cta-card">♣</span>
        </div>
        <h2>Prêt à jouer ?</h2>
        <p>Rejoignez la communauté et montrez vos talents au Rami 51</p>
        <div className="cta-buttons">
          <a href="http://localhost:5173" className="btn btn-gold btn-large" target="_blank" rel="noopener noreferrer">
            Créer un compte gratuit
          </a>
          <a href="http://localhost:5173" className="btn btn-white btn-large" target="_blank" rel="noopener noreferrer">
            Se connecter
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer className="footer">
    <div className="footer-container">
      <div className="footer-brand">
        <div className="logo">
          <div className="logo-cards">
            <span className="logo-card spade">♠</span>
            <span className="logo-card heart">♥</span>
          </div>
          <span className="logo-text">Rami 51</span>
        </div>
        <p>Le jeu de cartes classique, en ligne et gratuit.</p>
      </div>

      <div className="footer-links">
        <div className="footer-column">
          <h4>Jeu</h4>
          <a href="http://localhost:5173" target="_blank" rel="noopener noreferrer">Jouer</a>
          <a href="#rules">Règles</a>
          <a href="#features">Fonctionnalités</a>
        </div>
        <div className="footer-column">
          <h4>Communauté</h4>
          <a href="#">Classement</a>
          <a href="#">Tournois</a>
        </div>
        <div className="footer-column">
          <h4>Support</h4>
          <a href="#">FAQ</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </div>

    <div className="footer-bottom">
      <div className="footer-suits">
        <span>♠</span>
        <span className="red">♥</span>
        <span className="red">♦</span>
        <span>♣</span>
      </div>
      <p>&copy; 2025 Rami 51 - Tous droits réservés</p>
    </div>
  </footer>
);

// Main App
function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <RulesSection />
        <PreviewSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
