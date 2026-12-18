const site = "https://fluxogramas-interativos-ufsj.vercel.app";
const excludedCodes = new Set([".", "..", "sign-in", "dashboard", "robots.txt", "sitemap.xml"]);

export default async function sitemap(_request, response) {
	try {
		const api = process.env.VITE_API_URL;
		if (!api) throw new Error("Missing VITE_API_URL");

		const result = await fetch(`${api.replace(/\/+$/, "")}/course`, {
			signal: AbortSignal.timeout(5000),
		});
		if (!result.ok) throw new Error(`Course API returned ${result.status}`);

		const courses = await result.json();
		const paths = new Set(["/"]);
		for (const { code } of courses) {
			if (typeof code === "string" && code.trim() && !excludedCodes.has(code.toLowerCase())) {
				paths.add(`/${encodeURIComponent(code)}`);
			}
		}

		const entries = [...paths].map((path) => `  <url><loc>${site}${path}</loc></url>`).join("\n");
		response.setHeader("Content-Type", "application/xml; charset=utf-8");
		response.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600");
		return response
			.status(200)
			.send(
				`<?xml version="1.0" encoding="UTF-8"?>\n` +
					`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
			);
	} catch {
		response.setHeader("Cache-Control", "no-store");
		return response.status(503).send("Sitemap temporarily unavailable");
	}
}
