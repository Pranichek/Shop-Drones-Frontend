import { Link } from "react-router";

export function NotFoundPage() {
	return (
		<section>
			<h1>Page Not Found</h1>
			<Link to="/">Повернутися на головну</Link>
		</section>
	);
}
