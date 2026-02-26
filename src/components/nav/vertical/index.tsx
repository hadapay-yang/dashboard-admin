import { cn } from "@/utils";
import type { NavProps } from "../types";
import { NavList } from "./nav-list";

export function NavVertical({ data, className, ...props }: NavProps) {
	const items = data.flatMap((group) => group.items);
	return (
		<nav className={cn("flex w-full flex-col gap-1", className)} {...props}>
			{items.map((item, index) => (
				<NavList key={item.path || index} data={item} depth={1} />
			))}
		</nav>
	);
}
