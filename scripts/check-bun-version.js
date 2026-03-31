const currentVersion = Bun.version;

let latestVersion;
try {
	const res = await fetch("https://api.github.com/repos/oven-sh/bun/releases/latest");
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	const data = await res.json();
	latestVersion = data.tag_name.replace("bun-v", "");
} catch (error) {
	const errorMessage = error instanceof Error ? error.message : String(error);
	console.warn(`⚠ Failed to fetch latest Bun version: ${errorMessage}`);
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
		+ `⚠ Bun version is outdated\n`
		+ `   Current: ${currentVersion}\n`
		+ `   Latest:  ${latestVersion}\n`
		+ `   ⚠ Verify it before upgrading to reduce supply chain risk.\n`
		+ `   -> Verify: \x1b[1mhttps://bun.sh/\x1b[22m\n`
		+ `   -> Run: \x1b[1mbun update --version ${latestVersion}\x1b[22m`
		+ `\x1b[0m`
	);
} else {
	console.log(`\x1b[32m✓ Bun ${currentVersion} (latest: ${latestVersion})\x1b[0m`);
}
