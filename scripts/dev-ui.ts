// Dev UI Server
//
// Purpose: Serve the component preview on localhost with Bun hot reload

import preview from "../editor/ui/slider-row-preview.html";

const server = Bun.serve({
	hostname: "localhost",
	port: Number(process.env.PORT ?? 4001),
	development: { hmr: true },
	routes: { "/": preview },
});

console.log(`Slider row preview at ${server.url}`);
