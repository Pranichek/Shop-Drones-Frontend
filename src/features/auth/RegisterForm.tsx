import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../../shared/ui/Button";
import { useRegisterMutation } from "./authApi";
import type { RegisterRequest } from "./types";

interface RegisterValues extends RegisterRequest {
	confirmPassword: string;
}

export function RegisterForm() {
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<RegisterValues>({
		mode: "onChange",
	});
	const [registerUser, { isLoading }] = useRegisterMutation();
	const [sentEmail, setSentEmail] = useState("");

	async function onSubmit(data: RegisterValues) {
		try {
			await registerUser({
				firstName: data.firstName,
				email: data.email,
				password: data.password,
			}).unwrap();
			setSentEmail(data.email);
		} catch (error) {
			const apiError = error as FetchBaseQueryError;
			let message = "Щось пішло не так, спробуйте ще раз";

			if (apiError.status === 409) {
				message = "Користувач з таким email вже існує";
			}

			if (apiError.status === 400 || apiError.status === 422) {
				message = "Некоректний email або пароль";
			}

			if (apiError.status === "FETCH_ERROR") {
				message = "Немає зв'язку з сервером, спробуйте ще раз";
			}

			setError("root", { message: message });
		}
	}

	if (sentEmail) {
		return (
			<p className="form-success">
				Ми надіслали лист на {sentEmail}. Перейдіть за посиланням у листі, щоб
				підтвердити пошту.
			</p>
		);
	}

	return (
		<form noValidate className="form-data" onSubmit={handleSubmit(onSubmit)}>
			<input
				type="text"
				placeholder="Ім'я"
				{...register("firstName", {
					required: "Введіть ім'я",
					maxLength: { value: 50, message: "Ім'я занадто довге" },
				})}
			/>
			{errors.firstName && (
				<p className="form-error">{errors.firstName.message}</p>
			)}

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
					minLength: {
						value: 8,
						message: "Пароль має бути мінімум 8 символів",
					},
				})}
			/>
			{errors.password && (
				<p className="form-error">{errors.password.message}</p>
			)}

			<input
				type="password"
				placeholder="Підтвердження пароля"
				{...register("confirmPassword", {
					required: "Повторіть пароль",
					validate: (value, values) => {
						if (value !== values.password) {
							return "Паролі не збігаються";
						}
					},
				})}
			/>
			{errors.confirmPassword && (
				<p className="form-error">{errors.confirmPassword.message}</p>
			)}

			<Button type="submit" disabled={isLoading}>
				{isLoading ? "Реєстрація..." : "Зареєструватися"}
			</Button>

			{errors.root && <p className="form-error">{errors.root.message}</p>}
		</form>
	);
}
