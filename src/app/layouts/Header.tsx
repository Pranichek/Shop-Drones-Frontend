import { useState } from "react";
import { Link } from "react-router";
import { Modal } from "../../shared/ui/Modal";

export function Header() {
	const [isLoginOpen, setIsLoginOpen] = useState(false);

	return (
		<header className="site-header">
			<Link to="/" className="logo">
				Drones
			</Link>
			<button type="button" onClick={() => setIsLoginOpen(true)}>
				Увійти
			</button>
			<Modal
				isOpen={isLoginOpen}
				onClose={() => setIsLoginOpen(false)}
				title="Вхід"
			>
				<p>Тут скоро буде форма входу.</p>
			</Modal>
		</header>
	);
}
