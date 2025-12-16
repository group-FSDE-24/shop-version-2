import { Link } from "react-router"

function Header() {

  return (
    <header>
      <nav>
        <h1>Интерьер.</h1>
        <ul>
            <li><Link to="/">CATALOG</Link></li>
            <li><Link to="/admin-panel">ADMIN PANEL</Link></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
