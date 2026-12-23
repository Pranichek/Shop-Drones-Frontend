import { Link } from "react-router";

export function Header() {
	return (
		<header className="site-header">
			<Link to="/" className="logo">
				Drones
			</Link>
			<button type="button">Увійти</button>
		</header>
	);
}
