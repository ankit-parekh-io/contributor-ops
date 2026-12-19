import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { initAnalytics } from "./lib/analytics";
import "@fontsource-variable/manrope";
import "./styles.css";
import "./engagement.css";
import "./growth.css";
import "./authority.css";
import "./distribution.css";
import "./adoption.css";
import "./try.css";
import "./quality.css";
import "./launch.css";
import "./proof-journey.css";
import "./feedback-states.css";
import "./footer-redesign.css";
import "./brand-storytelling.css";
import "./universe-redesign.css";
import "./universe-polish.css";

initAnalytics();

ReactDOM.createRoot(document.getElementById("root")!).render(
	<React.StrictMode>
		<App />
	</React.StrictMode>,
);
