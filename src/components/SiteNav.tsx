import { NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'

function SiteNav() {
  const { pathname, hash } = useLocation()
  const navLinks = [
    {
      key: 'home',
      label: 'Home',
      to: '/',
    },
    {
      key: 'experience',
      label: 'Experience',
      to: '/#experience',
    },
    {
      key: 'projects',
      label: 'Projects',
      to: '/#projects',
    },
  ]

  return (
    <header className="nav">
      <div className="brand">
        <div className="brand-text">
          <div className="title-row">
            <div className="logo-wrap">
              <img
                className="logo"
                src={logo}
                alt="Bear Metal logo"
                draggable={false}
                onContextMenu={(event) => event.preventDefault()}
              />
            </div>
            <span className="title">Renie Joshi</span>
          </div>
        </div>
      </div>
      <nav className="links" aria-label="Primary">
        {navLinks.map((link) => {
          const isActive = pathname + hash === link.to
          return (
            <NavLink
              key={link.key}
              className="link"
              to={link.to}
              aria-current={isActive ? 'page' : false}
            >
              {link.label}
            </NavLink>
          )
        })}
      </nav>
    </header>
  )
}

export default SiteNav
