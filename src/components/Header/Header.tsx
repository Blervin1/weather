import { NavLink } from 'react-router-dom'
import './Header.css'

const Header = () => {
	return (
		<header className="header">
			<div className="logo">Weather</div>
			<nav className="header-nav">
				<ul>
					<li>
						<NavLink
							to="/"
							className={({ isActive }) => (isActive ? 'active' : '')}
						>
							Головна
						</NavLink>
					</li>
					<li>
						<NavLink
							to="/favorites"
							className={({ isActive }) => (isActive ? 'active' : '')}
						>
							Обране
						</NavLink>
					</li>
				</ul>
			</nav>
		</header>
	)
}

export default Header
