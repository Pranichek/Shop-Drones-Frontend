import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ReactModal from "react-modal";
import { AppProviders } from "./app/providers/AppProviders";
import { AppRouter } from "./app/router/AppRouter";
import "./app/styles/base.css";

ReactModal.setAppElement("#root");

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<AppProviders>
			<AppRouter />
		</AppProviders>
	</StrictMode>,
);
