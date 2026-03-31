import apiV1Sample from "@/routes/api/v1/sample";
import { createHonoApp } from "@/utils/factory/hono";

const apiRoutes = createHonoApp().route("/api/v1/sample", apiV1Sample);

export type ApiRoutes = typeof apiRoutes;

export default apiRoutes;
