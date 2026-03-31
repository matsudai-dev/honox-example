import type {} from "hono";

declare module "hono" {
	interface User {
		id: string;
		email: string;
	}
	interface Env {
		Variables: {
			user?: User;
		};
		Bindings: {
			DB: D1Database;
			THUMBNAILS: R2Bucket;
			RESEND_API_KEY: string;
			RESEND_EMAIL_FROM: string;
			GOOGLE_CLIENT_ID: string;
			GOOGLE_CLIENT_SECRET: string;
			GOOGLE_REDIRECT_URI: string;
			JWT_SECRET: string;
		};
	}
}
