// PMD adapter
//
// Purpose: Check PMD swatches, field colors, musical overlays and theme cleanup without a sibling checkout.

import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { Window } from "happy-dom";
import { applyPMDToDOM, clearPMDTheme, pmdGenerateNumericPalette } from "../shared/pmd-adapter";

// PMD ecfb0171c3dba144b8bd3c347d04425e3ff8f884 generateSwatches: hash id + hex in Base16 order for hues 0..359.
const fixtures = [
	["dark", undefined, "1fd953569c0a64f8fee6eb6c7c4f936545a0de3871ef43cfbef1ffe4b6ae9da2"],
	["dark", 0, "273b87edaa0657e32a09a0b5dceb71787cbaee0e5206d7a36bf8a238ed440933"],
	["dark", 245, "7844479b4f61b9a9dd2162d4423dcb22a15bd4a6e8366c2f05d6d9d075abe43e"],
	["light", undefined, "25f764472b48f6e716347d01f03189356c888601b73b3b437ffa09a590744212"],
	["light", 0, "2489cb8657546c2731a66c1aeb5114244d8e0393211ecfea1cc801802a421fee"],
	["light", 245, "66d1ccf159ba946ffcb643d6cbf3b0d8b43b61b6c19fe1c4fbaea190a7c4cece"],
] as const;

for (const [mode, accentHue, digest] of fixtures) {
	test(`PMD ${mode}, accent ${accentHue ?? "unlocked"}`, () => {
		const hash = createHash("sha256");
		const channels = createHash("sha256");
		for (let hue = 0; hue < 360; hue++) {
			const {
				base16,
				packed,
				channels: groups,
			} = pmdGenerateNumericPalette(hue, mode === "dark", accentHue !== undefined, accentHue);
			for (const [id, swatch] of Object.entries(base16)) {
				hash.update(id + swatch.hex);
				expect(packed[id]).toBe(Number.parseInt(swatch.hex.slice(1), 16));
			}
			if (accentHue === undefined) channels.update(JSON.stringify(groups));
		}
		expect(hash.digest("hex")).toBe(digest);
		// Channel ramps belong to the editor. Preserve their pre-migration RGB values.
		if (accentHue === undefined)
			expect(channels.digest("hex")).toBe(
				mode === "dark"
					? "d42d28f6e24806e61f140a3c6f1155a1e74b860a4f17d3ac7c878aa6145c6ed0"
					: "83bc6764a2839f10eee2c06947ec3c7bd1e9e5c2d1c5eac0b2d1ed7d715ed9a2",
			);
	});
}

test("PMD restores existing root colors after multiple hue changes", () => {
	const before = Object.getOwnPropertyDescriptor(globalThis, "document");
	const { document } = new Window();
	Object.defineProperty(globalThis, "document", { configurable: true, value: document });
	try {
		const style = document.documentElement.style;
		style.setProperty("--secondary-text", "red");
		for (const [hue, dark] of [[0, true], [345, false]] as const) {
			const { base16, tonic, fifthNote, channels } = pmdGenerateNumericPalette(hue, dark);
			applyPMDToDOM(base16);
			expect(document.documentElement.classList.contains("pmd-dynamic")).toBeTrue();
			for (const [name, value] of Object.entries({
				"secondary-text": base16.base0F,
				"editor-background": base16.base00,
				"input-box-outline": base16.base02,
				"slider-track": base16.base02,
				"slider-neutral": base16.base09,
				"disabled-note-primary": base16.base03,
				"ui-widget-background": base16.base02,
				tonic,
				"fifth-note": fifthNote,
				"pitch1-primary-note": channels.pitch[0].primaryNote,
				"noise2-secondary-channel": channels.noise[1].secondaryChannel,
				"mod4-primary-channel": channels.mod[3].primaryChannel,
			}))
				expect(style.getPropertyValue("--" + name)).toBe(value.hex);
		}
		style.setProperty("--unrelated", "blue");
		clearPMDTheme();
		expect(document.documentElement.classList.contains("pmd-dynamic")).toBeFalse();
		expect(style.getPropertyValue("--secondary-text")).toBe("red");
		expect(style.getPropertyValue("--unrelated")).toBe("blue");
		expect(style.getPropertyValue("--pitch1-primary-note")).toBe("");
		expect(style.getPropertyValue("--editor-background")).toBe("");
	} finally {
		if (before) Object.defineProperty(globalThis, "document", before);
		else Reflect.deleteProperty(globalThis, "document");
	}
});
