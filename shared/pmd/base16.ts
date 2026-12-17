// base16.ts
//
// Purpose: Generates Base16 color palettes from PMD variables
//
// This module:
// - Defines Base16 color slot mappings
// - Generates complete palettes with accent hue rotation
// - Formats OKLCH color strings for export

import type { RGB } from "./color";
import { rgbToHex, safeOklchToRgb } from "./color";
import type { PMDVariables } from "./variables";
import { type getComputed, HUE_MAX } from "./variables";

const OKLCH_PRECISION = 3;

export interface Base16Def {
	id: string;
	pmd: string;
	desc: string;
	l: number;
	c: number;
	offset?: number;
	overrideHue?: number;
}

export interface Base16Color extends Base16Def {
	rgb: RGB;
	hex: string;
	oklch: string;
	hue?: number;
}

export interface Base16Palette {
	[key: string]: Base16Color;
}

function rot(base: number, deg: number): number {
	return (base + deg + HUE_MAX) % HUE_MAX;
}

export function getBase16Defs(
	pmd: PMDVariables,
	computed: ReturnType<typeof getComputed>,
): {
	bg: Base16Def[];
	fg: Base16Def[];
	accent: Base16Def[];
} {
	const accent = (tier: string) => (pmd["4x"].l > 0.5 ? { l: 0.45, c: 0.14 } : pmd[tier]);
	return {
		bg: [
			{ id: "base00", pmd: "4x", desc: "Background", ...pmd["4x"] },
			{ id: "base01", pmd: "8x", desc: "Base Container", ...pmd["8x"] },
			{ id: "base02", pmd: "80×12%", desc: "Surface", ...computed.surface },
			{
				id: "base03",
				pmd: "88×40%",
				desc: "Disabled",
				...computed.disabled,
			},
		],
		fg: [
			{ id: "base04", pmd: "64x", desc: "Subtext", ...pmd["64x"] },
			{ id: "base05", pmd: "80x", desc: "Body Text", ...pmd["80x"] },
			{ id: "base06", pmd: "88x", desc: "Headers", ...pmd["88x"] },
			{ id: "base07", pmd: "100x", desc: "Max Contrast", ...pmd["100x"] },
		],
		accent: [
			{ id: "base08", pmd: "88x", ...accent("88x"), desc: "Danger" },
			{
				id: "base09",
				pmd: "64x+290",
				...accent("64x"),
				offset: 290,
				desc: "Constants",
			},
			{ id: "base0A", pmd: "80x", ...accent("80x"), desc: "Warning" },
			{ id: "base0B", pmd: "64x", ...accent("64x"), desc: "Strings" },
			{
				id: "base0C",
				pmd: "80x+140",
				...accent("80x"),
				offset: 140,
				desc: "Support",
			},
			{
				id: "base0D",
				pmd: "80x+30",
				...accent("80x"),
				offset: 30,
				desc: "Functions",
			},
			{
				id: "base0E",
				pmd: "64x-30",
				...accent("64x"),
				offset: -30,
				desc: "Keywords",
			},
			{
				id: "base0F",
				pmd: pmd["4x"].l > 0.5 ? "80×84%" : "80×68%",
				l: computed.muted.l,
				c: computed.muted.c,
				desc: "Meta",
			},
		],
	};
}

export function generatePalette(
	hue: number,
	pmd: PMDVariables,
	computed: ReturnType<typeof getComputed>,
	isHueLocked: boolean,
	lockedHueValue: number,
): Base16Palette {
	const defs = getBase16Defs(pmd, computed);
	const accentHue = isHueLocked ? lockedHueValue : hue;
	const colors: Base16Palette = {};

	[...defs.bg, ...defs.fg].forEach((def) => {
		const rgb = safeOklchToRgb(def.l, def.c, hue);
		colors[def.id] = {
			...def,
			rgb,
			hex: rgbToHex(rgb).toUpperCase(),
			oklch: `oklch(${def.l.toFixed(OKLCH_PRECISION)} ${def.c.toFixed(OKLCH_PRECISION)} ${Math.round(hue)})`,
		};
	});

	defs.accent.forEach((def) => {
		let h: number;
		if (def.overrideHue !== undefined) {
			h = def.overrideHue;
		} else if (def.offset !== undefined) {
			h = rot(accentHue, def.offset);
		} else {
			h = accentHue;
		}
		const { l, c } = def;
		const rgb = safeOklchToRgb(l, c, h);
		colors[def.id] = {
			...def,
			rgb,
			hex: rgbToHex(rgb).toUpperCase(),
			hue: h,
			oklch: `oklch(${l.toFixed(OKLCH_PRECISION)} ${c.toFixed(OKLCH_PRECISION)} ${Math.round(h)})`,
		};
	});

	return colors;
}
