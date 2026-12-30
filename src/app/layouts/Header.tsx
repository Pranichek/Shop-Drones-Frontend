import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../../entities/user/useAuth";
import { AuthModal, type AuthTab } from "../../features/auth/AuthModal";
import { useLogoutMutation } from "../../features/auth/authApi";
import { Button } from "../../shared/ui/Button";

export function Header() {
	const { user } = useAuth();
	const [logout] = useLogoutMutation();
	const [authTab, setAuthTab] = useState<AuthTab | null>(null);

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
					<Button
						variant="outline"
						onClick={() => {
							setAuthTab(null);
							logout();
						}}
					>
						Вийти
					</Button>
				</div>
			) : (
				<div className="header-actions">
					<Button variant="outline" onClick={() => setAuthTab("register")}>
						Реєстрація
					</Button>
					<Button onClick={() => setAuthTab("login")}>Увійти</Button>
					<AuthModal
						isOpen={authTab !== null}
						activeTab={authTab ?? "login"}
						onTabChange={setAuthTab}
						onClose={() => setAuthTab(null)}
					/>
				</div>
			)}
		</header>
	);
}
