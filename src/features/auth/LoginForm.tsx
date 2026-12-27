import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useForm } from "react-hook-form";
import { Button } from "../../shared/ui/Button";
import { useLoginMutation } from "./authApi";
import type { LoginRequest } from "./types";

export function LoginForm() {
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<LoginRequest>({
		mode: "onChange",
	});
	const [loginUser, { isLoading }] = useLoginMutation();

	async function onSubmit(data: LoginRequest) {
		try {
			await loginUser(data).unwrap();
		} catch (error) {
			const apiError = error as FetchBaseQueryError;
			let message = "Щось пішло не так, спробуйте ще раз";

			if (apiError.status === 401) {
				message = "Неправильний email або пароль";
			}

			if (apiError.status === "FETCH_ERROR") {
				message = "Немає зв'язку з сервером, спробуйте ще раз";
			}

			setError("root", { message: message });
		}
	}

	return (
		<form noValidate className="form-data" onSubmit={handleSubmit(onSubmit)}>
			<input
				type="email"
				placeholder="Email"
				{...register("email", {
					required: "Введіть email",
					validate: (value) => {
						if (!value.includes("@") || !value.includes(".")) {
							return "Некоректний email";
						}
					},
				})}
			/>
			{errors.email && <p className="form-error">{errors.email.message}</p>}

			<input
				type="password"
				placeholder="Пароль"
				{...register("password", {
					required: "Введіть пароль",
				})}
			/>
			{errors.password && (
				<p className="form-error">{errors.password.message}</p>
			)}

			<Button type="submit" disabled={isLoading}>
				{isLoading ? "Вхід..." : "Увійти"}
			</Button>

			{errors.root && <p className="form-error">{errors.root.message}</p>}
		</form>
	);
}
