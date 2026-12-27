import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router";
import { useVerifyEmailMutation } from "../../features/auth/authApi";

export function VerifyEmailPage() {
	const [searchParams] = useSearchParams();
	const token = searchParams.get("token");
	const [verifyEmail, { isLoading, isSuccess, isError }] =
		useVerifyEmailMutation();
	const isSent = useRef(false);

	useEffect(() => {
		if (token && !isSent.current) {
			isSent.current = true;
			verifyEmail({ token: token });
		}
	}, [token, verifyEmail]);

	return (
		<section>
			<h1>Підтвердження пошти</h1>
			{!token && <p>Посилання неправильне</p>}
			{isLoading && <p>Перевіряємо...</p>}
			{isSuccess && <p>Пошту підтверджено, ви увійшли в акаунт</p>}
			{isError && <p>Посилання недійсне або застаріло</p>}
			<Link to="/">Повернутися на головну</Link>
		</section>
	);
}
