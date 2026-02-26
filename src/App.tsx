import { Helmet } from "react-helmet-async";
import { Outlet } from "react-router";
import Logo from "@/assets/icons/ic-logo-badge.svg";
import { MotionLazy } from "./components/animate/motion-lazy";
import { RouteLoadingProgress } from "./components/loading";
import Toast from "./components/toast";
import { GLOBAL_CONFIG } from "./global-config";

if (import.meta.env.DEV) {
	import("react-scan").then(({ scan }) => {
		scan({
			enabled: false,
			showToolbar: true,
			log: false,
			animationSpeed: "fast",
		});
	});
}

function App() {
	return (
		<>
			<Helmet>
				<title>{GLOBAL_CONFIG.appName}</title>
				<link rel="icon" href={Logo} />
			</Helmet>

			<Toast />
			<RouteLoadingProgress />

			<MotionLazy>
				<Outlet />
			</MotionLazy>
		</>
	);
}

export default App;
