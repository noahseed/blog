const skills = [
  "HTML & CSS",
  "JavaScript",
  "PHP",
  "MySQL / MariaDB",
  "Python",
  "C#",
  "Bootstrap",
  "Git",
];
const experiences = [
  [
    "2007 — 2009",
    "Média-planneur",
    "FMC Radio",
    "Planification et mise à l’antenne des médias : musiques, publicités et jingles.",
  ],
  [
    "2001 — 2007",
    "Webmaster",
    "Eurêka!",
    "Réalisation de différents sites web.",
  ],
  [
    "2000 — 2001",
    "Assistant technicien radio",
    "FMC Radio",
    "Enregistrement, diffusion des émissions et technique radio.",
  ],
];
export default function Home() {
  return (
    <>
      <a className="skip" href="#contenu">
        Aller au contenu
      </a>
      <header>
        <a className="brand" href="#">
          src<span>.</span>
        </a>
        <nav aria-label="Navigation principale">
          <a href="#apropos">À propos</a>
          <a href="#projets">Projets</a>
          <a href="#parcours">Parcours</a>
          <a
            href="https://portfolio.rondeau-cameira.fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            Portfolio <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <a className="nav-contact" href="#contact">
          Échangeons <span aria-hidden="true">↗</span>
        </a>
      </header>
      <main id="contenu">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="dot" /> DÉVELOPPEMENT WEB · MOBILE · DEVOPS
            </p>
            <h1>
              Sébastien
              <br />
              Rondeau Cameira<span className="accent">.</span>
            </h1>
            <p className="intro">
              Du code, de la curiosité.
              <br />
              <em>Et l’envie de construire.</em>
            </p>
            <p className="hero-description">
              Bienvenue dans mon univers. Développement, informatique et projets
              personnels : voici ce qui m’anime.
            </p>
            <div className="actions">
              <a className="button" href="#projets">
                Explorer mes projets <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="/cv-sebastien-fr.pdf" download>
                Télécharger mon CV ↓
              </a>
            </div>
          </div>
          <div className="portrait">
            <img
              src="/me.webp"
              width="350"
              height="350"
              alt="Portrait de Sébastien Rondeau Cameira"
              fetchPriority="high"
            />
            <div className="portrait-note">
              <span aria-hidden="true">✳</span> Un parcours, plusieurs
              horizons.
            </div>
            <span className="portrait-index" aria-hidden="true">
              01 / BONJOUR
            </span>
          </div>
          <div className="hero-bottom">
            <span>Développeur web & web mobile · Technicien DevOps</span>
            <a href="#apropos">FAIRE DÉFILER ↓</a>
          </div>
        </section>
        <section id="apropos" className="about wrap">
          <div>
            <p className="eyebrow">01 — À PROPOS</p>
            <h2>
              La technique,
              <br />
              <em>avec un côté humain.</em>
            </h2>
          </div>
          <div>
            <p className="large-copy">
              Du monde de la radio à celui du web, mon parcours réunit médias,
              informatique et développement.
            </p>
            <p>
              Je m’intéresse aux outils qui permettent de créer, de partager et
              de faire circuler les idées. Ce site rassemble mes compétences,
              mes expériences et les projets que je développe.
            </p>
            <div className="skills">
              {skills.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <p className="languages">
              Langues : français, portugais, anglais, espagnol et italien.
            </p>
          </div>
        </section>
        <section id="projets" className="projects">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 — PROJETS & EXPLORATIONS</p>
                <h2>
                  Mon terrain de jeu<span className="accent">.</span>
                </h2>
              </div>
              <a
                className="text-link"
                href="https://github.com/noahseed/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Voir mon GitHub ↗
              </a>
            </div>
            <div className="project-grid">
              {[
                [
                  "maxxie432bot.webp",
                  "Maxxie 432Hz",
                  "Musique & Telegram",
                  "maxxie_432hz",
                  "Maxxie_432Hz_Bot",
                ],
                [
                  "maxxiefilmsbot.webp",
                  "Maxxie Films",
                  "Cinéma & Telegram",
                  "maxxie_films",
                  "maxxie_films_bot",
                ],
              ].map(([image, name, category, channel, bot], i) => (
                <article key={name} className="project">
                  <a
                    className="project-image"
                    href={"https://t.me/" + channel}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={"Découvrir le canal " + name}
                  >
                    <span className="project-number">0{i + 1}</span>
                    <img
                      src={"/" + image}
                      width="600"
                      height="400"
                      alt={name}
                      loading="lazy"
                    />
                    <span className="project-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                  <div className="project-details">
                    <div>
                      <p className="eyebrow">{category}</p>
                      <h3>{name}</h3>
                    </div>
                    <a
                      href={"https://t.me/" + bot}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ouvrir le bot ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="parcours" className="wrap journey">
          <div>
            <p className="eyebrow">03 — PARCOURS</p>
            <h2>
              Un fil conducteur :<br />
              <em>la curiosité.</em>
            </h2>
            <p>
              Des médias au développement,
              <br />
              apprendre et faire évoluer mes compétences.
            </p>
            <a className="text-link" href="/cv-sebastien-fr.pdf" download>
              Mon parcours en PDF ↓
            </a>
          </div>
          <div className="timeline">
            {experiences.map(([date, title, place, text]) => (
              <article key={date}>
                <span className="date">{date}</span>
                <h3>{title}</h3>
                <p className="place">{place}</p>
                <p>{text}</p>
              </article>
            ))}
            <details>
              <summary>
                Formations <span aria-hidden="true">＋</span>
              </summary>
              <article>
                <span className="date">2018 — 2019 · CRP Mulhouse</span>
                <h3>A.B.C. Développement</h3>
                <p>HTML, CSS, JavaScript, PHP, MySQL, C#, Java.</p>
              </article>
              <article>
                <span className="date">2013 — 2014 · CRP Le Belloy</span>
                <h3>Technicien d’Assistance Informatique</h3>
                <p>Formation et obtention du titre.</p>
              </article>
            </details>
          </div>
        </section>
        <section id="contact" className="contact">
          <div className="wrap">
            <p className="eyebrow">04 — GARDONS LE CONTACT</p>
            <h2>
              La suite commence
              <br />
              par un <em>bonjour.</em>
              <span aria-hidden="true">↗</span>
            </h2>
            <p>Un projet, une question ou simplement envie d’échanger ?</p>
            <div className="contact-links">
              <a
                href="https://www.linkedin.com/in/noahseed/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://t.me/noahseed"
                target="_blank"
                rel="noopener noreferrer"
              >
                Telegram ↗
              </a>
              <a
                href="https://github.com/noahseed/"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <a className="brand" href="#">
          src<span>.</span>
        </a>
        <span>
          <a
            href="https://www.rondeau-cameira.fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            © <span data-copyright-year>2026</span> Sébastien Rondeau Cameira
          </a>
        </span>
        <a href="#">Retour en haut ↑</a>
      </footer>
      <script defer src="/copyright.js" />
    </>
  );
}
