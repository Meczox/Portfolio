export default function Footer() {
  return (
    <footer>
      <div className="inner">
        <span>© 2026 Kongmony Bun — soldered together in Sydney</span>
        <div className="socials">
          <a href="https://github.com/Meczox" aria-label="GitHub" target="_blank" rel="noreferrer">
            <img className="pixel" src="/assets/icon_github.png" alt="GitHub" />
          </a>
          <a href="https://www.linkedin.com/in/kongmony-bun-b86685297/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
            <img className="pixel" src="/assets/icon_linkedin.png" alt="LinkedIn" />
          </a>
          <a href="mailto:meczox@gmail.com" aria-label="Email">
            <img className="pixel" src="/assets/icon_mail.png" alt="Email" />
          </a>
        </div>
      </div>
    </footer>
  )
}
