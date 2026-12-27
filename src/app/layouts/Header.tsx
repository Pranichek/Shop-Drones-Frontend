import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../../entities/user/useAuth";
import { useLogoutMutation } from "../../features/auth/authApi";
import { LoginForm } from "../../features/auth/LoginForm";
import { RegisterForm } from "../../features/auth/RegisterForm";
import { Button } from "../../shared/ui/Button";
import { Modal } from "../../shared/ui/Modal";

export function Header() {
	const { user } = useAuth();
	const [logout] = useLogoutMutation();
	const [isLoginOpen, setIsLoginOpen] = useState(false);
	const [isRegisterOpen, setIsRegisterOpen] = useState(false);

	return (
		<header className="site-header">
			<Link to="/" className="logo">
				Drones
			</Link>
			{user ? (
				<div className="header-actions">
					<p className="me">
						Ви увійшли як <b>{user.firstName ?? user.email}</b>
					</p>
					<Button variant="outline" onClick={() => logout()}>
						Вийти
					</Button>
				</div>
			) : (
				<div className="header-actions">
					<Button variant="outline" onClick={() => setIsRegisterOpen(true)}>
						Реєстрація
					</Button>
					<Button onClick={() => setIsLoginOpen(true)}>Увійти</Button>
					<Modal
						isOpen={isLoginOpen}
						onClose={() => setIsLoginOpen(false)}
						title="Вхід"
					>
						<LoginForm />
					</Modal>
					<Modal
						isOpen={isRegisterOpen}
						onClose={() => setIsRegisterOpen(false)}
						title="Реєстрація"
					>
						<RegisterForm />
					</Modal>
				</div>
			)}
		</header>
	);
}
