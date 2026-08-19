import { serve } from "@hono/node-server";
import { Hono } from "hono";
import "dotenv/config";

import { drizzle } from "drizzle-orm/node-postgres";
import { getEnvVariables } from "./envValidator.js";

async function main() {
	const envVariables = getEnvVariables();
	const db = drizzle(envVariables.databaseUrl);

	const app = new Hono();

	app.get("/", (context) => {
		return context.json({ goober: true });
	});

	serve(
		{
			fetch: app.fetch,
			port: 3000,
		},
		(info) => {
			console.log(`Server is running on http://localhost:${info.port}`);
		},
	);
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
