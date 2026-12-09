// Account sidebar for the inner pages (profile, listings, messages, friends).
// Styled to match the homepage's categories panel.
import { Link, NavLink } from 'react-router-dom'
import uciLogo from '../../assets/uci-logo.png'
import { useAuthUser } from '../../hooks/useAuthUser'
import './Sidebar.css'

const ICONS = {
  profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></>,
  listings: <><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9z" /><circle cx="8" cy="8" r="1.5" /></>,
  messages: <path d="M4 5h16v11H9l-5 4z" />,
  friends: <><circle cx="9" cy="8" r="3.5" /><path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M22 20v-1a5 5 0 0 0-3.5-4.8" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></>,
  back: <path d="M19 12H5M11 18l-6-6 6-6" />,
}

function Icon({ name }) {
  return (
    <svg className="account-sidebar-icon" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}

function Sidebar() {
  const { user } = useAuthUser()

  const items = user
    ? [
        { to: `/profile/${user.id}`, label: 'My profile', icon: 'profile' },
        { to: `/MyListings/${user.id}`, label: 'My listings', icon: 'listings' },
        { to: '/messages', label: 'Messages', icon: 'messages' },
        { to: '/friends', label: 'Friends', icon: 'friends' },
        { to: '/settings', label: 'Settings', icon: 'settings' },
      ]
    : []

  return (
    <aside className="account-sidebar">
      <Link to="/" className="account-sidebar-logo" aria-label="UniMarket home" title="Return to homepage">
        <img src={uciLogo} alt="UCI" />
      </Link>

      {items.length > 0 && (
        <nav className="account-sidebar-nav" aria-label="Your account">
          <h3 className="account-sidebar-heading">Your account</h3>
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              title={item.label}
              className={({ isActive }) => `account-sidebar-item${isActive ? ' active' : ''}`}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}

      <Link to="/" className="account-sidebar-item account-sidebar-back" title="Back to market">
        <Icon name="back" />
        <span>Back to market</span>
      </Link>
    </aside>
  )
}

export default Sidebar
