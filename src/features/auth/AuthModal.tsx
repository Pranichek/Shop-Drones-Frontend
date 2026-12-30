import { Modal } from "../../shared/ui/Modal";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";

export type AuthTab = "login" | "register";

interface AuthModalProps {
	isOpen: boolean;
	activeTab: AuthTab;
	onTabChange: (tab: AuthTab) => void;
	onClose: () => void;
}

export function AuthModal({
	isOpen,
	activeTab,
	onTabChange,
	onClose,
}: AuthModalProps) {
	const isLogin = activeTab === "login";

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			title="Вхід та реєстрація"
			header={
				<div
					className="auth-tabs"
					role="tablist"
					aria-label="Вхід та реєстрація"
				>
					<button
						type="button"
						id="auth-tab-login"
						role="tab"
						aria-selected={isLogin}
						aria-controls="auth-tabpanel"
						className={isLogin ? "auth-tab auth-tab-active" : "auth-tab"}
						onClick={() => onTabChange("login")}
					>
						Вхід
					</button>
					<button
						type="button"
						id="auth-tab-register"
						role="tab"
						aria-selected={!isLogin}
						aria-controls="auth-tabpanel"
						className={!isLogin ? "auth-tab auth-tab-active" : "auth-tab"}
						onClick={() => onTabChange("register")}
					>
						Реєстрація
					</button>
				</div>
			}
		>
			<div
				id="auth-tabpanel"
				role="tabpanel"
				aria-labelledby={isLogin ? "auth-tab-login" : "auth-tab-register"}
			>
				{isLogin ? <LoginForm /> : <RegisterForm />}
			</div>
		</Modal>
	);
}
