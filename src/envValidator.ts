export function getEnvVariables() {
	const databaseUrl = process.env["DATABASE_URL"];
	if (!databaseUrl) {
		throw Error("DATABASE_URL missing from env");
	}

	return {
		databaseUrl,
	};
}
