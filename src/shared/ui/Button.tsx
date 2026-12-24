import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: ButtonVariant;
};

// Базова кнопка інтерфейсу з варіантами оформлення primary та outline
export function Button({
	variant = "primary",
	className,
	type = "button",
	children,
	...props
}: ButtonProps) {
	// Формуємо класи кнопки залежно від обраного variant та додаткового className
	const classes = className
		? `btn btn-${variant} ${className}`
		: `btn btn-${variant}`;

	// Решта стандартних атрибутів кнопки (onClick, disabled тощо) передається через ...props
	return (
		<button type={type} className={classes} {...props}>
			{children}
		</button>
	);
}
