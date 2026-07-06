import Window from '../components/Window'

export default function Contact() {
  return (
    <div className="wrap">
      <div className="sec-head" style={{ marginTop: 44 }}>
        <span className="refdes">TX/RX</span>
        <h2>OPEN_UART</h2>
      </div>
      <div className="contact-grid">
        <Window title="kbun@unsw: ~/contact" console>
          <span className="term-line"><span className="prompt">&gt; </span>ping kongmony --all-channels</span>
          <span className="term-line" style={{ color: 'var(--ink-dim)' }}>
            Internships, hardware projects, FPGA talk, or a good C question —
            all packets acknowledged. Based in Kingsford, Sydney NSW.
          </span>
          <div className="contact-links">
            <a href="mailto:meczox@gmail.com">
              <img className="pixel" src="/assets/icon_mail.png" alt="" aria-hidden="true" />
              meczox@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/kongmony-bun-b86685297/" target="_blank" rel="noreferrer">
              <img className="pixel" src="/assets/icon_linkedin.png" alt="" aria-hidden="true" />
              linkedin.com/in/kongmony-bun
            </a>
            <a href="tel:+61405343796">
              <img className="pixel" src="/assets/icon_terminal.png" alt="" aria-hidden="true" />
              +61 405 343 796
            </a>
            <a href="https://github.com/Meczox" target="_blank" rel="noreferrer">
              <img className="pixel" src="/assets/icon_github.png" alt="" aria-hidden="true" />
              github.com/Meczox
            </a>
          </div>
          <span className="term-line" style={{ marginTop: 16 }}>
            <span className="prompt">&gt; </span><span className="cursor" aria-hidden="true"></span>
          </span>
        </Window>
        <Window title="STATUS.SYS">
          <div style={{ textAlign: 'center' }}>
            <img className="pixel" src="/assets/misc_robot.png" alt="Pixel robot assistant"
              style={{ width: 110 }} />
            <p style={{ marginTop: 14, fontFamily: 'var(--font-term)', fontSize: 20 }}>
              STATUS: <span style={{ color: 'var(--green-terminal)' }}>OPEN TO INTERNSHIPS</span>
            </p>
            <p style={{ color: 'var(--ink-dim)', fontFamily: 'var(--font-term)', fontSize: 19 }}>
              English · Khmer · 中文(基础)
            </p>
            <div className="badge-row" style={{ justifyContent: 'center', marginTop: 12 }}>
              <img src="/assets/badge_embedded.png" alt="Embedded" />
              <img src="/assets/badge_fpga.png" alt="FPGA" />
            </div>
          </div>
        </Window>
      </div>
    </div>
  )
}
