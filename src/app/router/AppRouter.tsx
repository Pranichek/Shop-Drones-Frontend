import { Route, Routes } from "react-router";
import { HomePage } from "../../pages/home/HomePage";
import { NotFoundPage } from "../../pages/not-found/NotFoundPage";
import { VerifyEmailPage } from "../../pages/verify-email/VerifyEmailPage";
import { MainLayout } from "../layouts/MainLayout";

export function AppRouter() {
	return (
		<Routes>
			<Route path="/" element={<MainLayout />}>
				<Route index element={<HomePage />} />
				<Route path="verify-email" element={<VerifyEmailPage />} />
				<Route path="*" element={<NotFoundPage />} />
			</Route>
		</Routes>
	);
}
