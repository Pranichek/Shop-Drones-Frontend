import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: ButtonVariant;
};

export function Button({
	variant = "primary",
	className,
	type = "button",
	children,
	...props
}: ButtonProps) {
	const classes = className
		? `btn btn-${variant} ${className}`
		: `btn btn-${variant}`;

	return (
		<button type={type} className={classes} {...props}>
			{children}
		</button>
	);
}
