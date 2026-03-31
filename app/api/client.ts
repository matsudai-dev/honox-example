import { hc } from "hono/client";
import type { ApiRoutes } from "@/index";

export function getApiClient() {
	return hc<ApiRoutes>("/", {
		init: {
			credentials: "include",
		},
	}).api;
}
