import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "@/theme/theme-provider";

// ⚠️ 只创建一次
const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			retry: false,
			refetchOnWindowFocus: false,
		},
	},
});

export function Providers({ children }: { children: ReactNode }) {
	return (
		<HelmetProvider>
			<QueryClientProvider client={queryClient}>
				<ThemeProvider adapters={[]}>{children}</ThemeProvider>
			</QueryClientProvider>
		</HelmetProvider>
	);
}
