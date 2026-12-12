import { useState } from 'react'

function Navbar({ navigation, activeSection, phoneHref, shopName }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [brandPrimary, ...brandSecondary] = shopName.split(' ')
  const brandInitials = shopName.split(/\s+/).map((part) => part[0]).join('').slice(0, 2)
  return <header className="site-header">
    <nav className="navbar" aria-label="Main navigation">
      <a className="brand-lockup" href="#home" aria-label={`${shopName} home`} onClick={() => setMenuOpen(false)}>
        <span className="brand-mark">{brandInitials}</span><span className="brand-name">{brandPrimary}<span>{brandSecondary.join(' ')}</span></span>
      </a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">{menuOpen ? <path d="m18 6-12 12M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
      </button>
      <div className={`nav-content${menuOpen ? ' nav-open' : ''}`}>
        <div className="nav-links">{navigation.map((item) => <a key={item.href} className={activeSection === item.href.slice(1) ? 'nav-active' : ''} aria-current={activeSection === item.href.slice(1) ? 'location' : undefined} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</div>
        <a href={phoneHref || '#contact'} className="nav-call"><span>Call now</span><span className="nav-call-icon">↗</span></a>
      </div>
    </nav>
  </header>
}

export default Navbar
