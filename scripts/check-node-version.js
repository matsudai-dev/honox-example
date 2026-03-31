let currentVersion;
try {
	const result = Bun.spawnSync(["node", "--version"]);
	if (result.exitCode !== 0) throw new Error("node not found");
	currentVersion = result.stdout.toString().trim().replace("v", "");
} catch {
	console.error(`\x1b[31m✗ Node.js is not installed or not in PATH\n   -> Run: winget install OpenJS.NodeJS.LTS\x1b[0m`);
	process.exit(1);
}

let latestVersion;
try {
	const res = await fetch("https://api.github.com/repos/nodejs/node/releases?per_page=20");
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	const releases = await res.json();
	const latest = releases.find((r) => Number(r.tag_name.replace("v", "").split(".")[0]) % 2 === 0);
	if (!latest) throw new Error("No LTS release found");
	latestVersion = latest.tag_name.replace("v", "");
} catch (error) {
	const errorMessage = error instanceof Error ? error.message : String(error);
	console.warn(`⚠ Failed to fetch latest Node.js version: ${errorMessage}`);
	process.exit(0);
}

const toTuple = (v) => v.split(".").map(Number);

const isOlderThan = (current, expected) => {
	const c = toTuple(current);
	const e = toTuple(expected);
	for (let i = 0; i < 3; i++) {
		if (c[i] > e[i]) return false;
		if (c[i] < e[i]) return true;
	}
	return false;
};

if (isOlderThan(currentVersion, latestVersion)) {
	console.warn(`\x1b[33m`
		+ `⚠ Node.js version is outdated\n`
		+ `   Current: ${currentVersion}\n`
		+ `   Latest:  ${latestVersion}\n`
		+ `   ⚠ Verify it before upgrading to reduce supply chain risk.\n`
		+ `   -> Verify: \x1b[1mhttps://nodejs.org/\x1b[22m\n`
		+ `   -> Run: \x1b[1mwinget upgrade OpenJS.NodeJS.LTS\x1b[22m`
		+ `\x1b[0m`
	);
} else {
	console.log(`\x1b[32m✓ Node.js ${currentVersion} (latest: ${latestVersion})\x1b[0m`);
}
