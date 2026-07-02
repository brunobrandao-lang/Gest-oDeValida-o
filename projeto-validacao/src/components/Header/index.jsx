import { Link } from 'react-router-dom'
import './style.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h2>Gestão de Usuários</h2>
        </div>
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/cadastro" className="nav-link">Cadastro</Link>
          <Link to="/lista" className="nav-link">Lista de Usuários</Link>
        </nav>
      </div>
    </header>
  )
}