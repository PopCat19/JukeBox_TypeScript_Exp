// Slider Row Preview
//
// Purpose: Mount the editor slider row with live theme, width, state, and spacing controls

import { HTML } from "imperative-html/dist/esm/elements-strict";
import { ColorConfig } from "../../shared/color-config";
import { designTokenCssVars } from "../../shared/styles/css-var-contract";
import { activate as activateInspector } from "../core/dev-inspector";
import "../rendering/style";
import { SliderNumWidget } from "./sliders/slider-num-widget";

const { defaultTheme, themes } = ColorConfig;
const rootStyle = document.documentElement.style;
const initialRootStyle = rootStyle.cssText;
const theme = HTML.select(
	HTML.option({ value: defaultTheme }, "PMD Dynamic"),
	...Object.keys(themes)
		.sort((a, b) => a.localeCompare(b))
		.map((name) => HTML.option({ value: name }, name)),
);

function spacingPicker(property: "gap" | "padding"): HTMLSelectElement {
	const tokens = designTokenCssVars.filter((name) => name.startsWith(`--${property}-`));
	return HTML.select(
		HTML.option({ value: "" }, "Editor default"),
		...tokens.map((name) => HTML.option({ value: name }, name)),
	);
}

const width = HTML.input({ type: "range", min: "144", max: "480", value: "192" });
const widthLabel = HTML.output();
const state = HTML.select(
	HTML.option({ value: "default" }, "Default"),
	HTML.option({ value: "modulated" }, "Modulated"),
);
const gap = spacingPicker("gap");
const padding = spacingPicker("padding");
const controls = HTML.div(
	{ class: "preview-controls" },
	HTML.label("Theme", theme),
	HTML.label(HTML.span("Width ", widthLabel), width),
	HTML.label("State", state),
	HTML.label("Slider gap", gap),
	HTML.label("Row padding", padding),
	HTML.button({ type: "button", onclick: activateInspector }, "Inspect styles"),
);

const widget = new SliderNumWidget(null, null, 0, 100, 60, "Pan:", undefined, { midTick: true });
const sliderGroup = widget.slider.container.parentElement;
if (!sliderGroup) throw new Error("Slider row preview requires a slider group");
const defaultInputMargin = widget.inputBox.style.marginLeft;
widget.inputBox.setAttribute("aria-label", "Pan");
widget.slider.input.setAttribute("aria-label", "Pan slider");
widget.slider.input.style.cssText =
	"position: absolute; inset: 0; opacity: 0; pointer-events: none;";
const specimen = HTML.div({ class: "beepboxEditor preview-specimen", tabindex: "-1" }, widget.row);
const main = document.querySelector("main");
if (!main) throw new Error("Slider row preview requires a main element");
main.append(controls, specimen);

function updateTheme(): void {
	// PMD writes inline variables on :root. Clear its previous values before applying a bundled theme.
	rootStyle.cssText = initialRootStyle;
	ColorConfig.setTheme(theme.value);
}

const updateLayout = (): void => {
	specimen.style.width = `${width.value}px`;
	widthLabel.value = `${width.value} px`;
	sliderGroup.style.gap = gap.value ? `var(${gap.value})` : "";
	widget.inputBox.style.marginLeft = gap.value ? "0" : defaultInputMargin;
	widget.row.style.padding = padding.value ? `var(${padding.value})` : "";
};

state.addEventListener("change", () => {
	const modulated = state.value === "modulated";
	widget.slider.container.classList.toggle("modSlider", modulated);
	widget.inputBox.classList.toggle("modActive", modulated);
});
theme.addEventListener("change", updateTheme);
width.addEventListener("input", updateLayout);
gap.addEventListener("change", updateLayout);
padding.addEventListener("change", updateLayout);
widget.slider.input.addEventListener("input", () => {
	widget.updateValue(widget.slider.input.valueAsNumber);
});
widget.inputBox.addEventListener("change", () => {
	const value = Number.isNaN(widget.inputBox.valueAsNumber)
		? Number(widget.slider.input.value)
		: Math.round(widget.inputBox.valueAsNumber);
	widget.updateValue(Math.max(0, Math.min(100, value)));
});
new ResizeObserver(() => {
	widget.slider.refreshLayout();
}).observe(widget.slider.container);
updateLayout();
updateTheme();
