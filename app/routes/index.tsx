import { createRoute } from "honox/factory";
import DarkModeSwitch from "@/islands/dark-mode-switch";
import IslandSample from "@/islands/island-sample";

export default createRoute((c) => {
	return c.render(
		<div class="min-h-screen flex items-center justify-center">
			<div class="max-w-md w-full p-6 rounded-lg shadow-md">
				<h1 class="text-2xl font-bold text-center mb-6">Top Page</h1>
				<div class="my-8">
					<DarkModeSwitch />
				</div>
				<IslandSample />
			</div>
		</div>,
	);
});
