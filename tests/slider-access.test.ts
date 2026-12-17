// Slider access
//
// Purpose: Verify range ownership, accessible names and slider input behavior.

import { afterEach, expect, test } from "bun:test";
import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { SliderNumWidget } from "../editor/ui/sliders/slider-num-widget";
import { rangeSlider } from "../editor/ui/sliders/slider";
import { buildFormInputsCSS } from "../editor/rendering/styles/form-inputs";

if (!GlobalRegistrator.isRegistered) GlobalRegistrator.register();

const root = document.createElement("div");
root.className = "beepboxEditor";
const style = document.createElement("style");
style.textContent = buildFormInputsCSS();

afterEach(() => {
	root.remove();
	root.replaceChildren();
	style.remove();
});

test("paired range and number follow the current label and leave one tab stop per control", () => {
	const widget = new SliderNumWidget(null, null, 0, 359, 3, "Hue: ", undefined);
	document.head.append(style);
	document.body.append(root);
	root.append(widget.row);
	const { container, input } = widget.slider;
	expect(input.getAttribute("aria-label")).toBe("Hue");
	expect(widget.inputBox.getAttribute("aria-label")).toBe("Hue");
	expect(getComputedStyle(input).display).not.toBe("none");
	input.focus();
	expect(document.activeElement).toBe(input);
	widget.setRangeAndLabel(-180, 180, "Clock offset");
	expect(input.getAttribute("aria-label")).toBe("Clock offset");
	expect(widget.inputBox.getAttribute("aria-label")).toBe("Clock offset");
	container.setAttribute("role", "slider");
	container.tabIndex = 0;
	expect(getComputedStyle(input).display).toBe("none");
});

test("an unpaired native input moves the rail without a song or preview listener", () => {
	const slider = rangeSlider(null, null, 0, 100, 10, { title: "Speed" });
	const rail = slider.container.querySelector<HTMLElement>(".slider-rail")!;
	expect(slider.input.title).toBe("Speed");
	slider.input.value = "65";
	slider.input.dispatchEvent(new Event("input"));
	expect(rail.style.getPropertyValue("--rail-value")).toBe("0.65");
	slider.input.disabled = true;
	let events = 0;
	slider.input.addEventListener("input", () => {
		events++;
	});
	rail.dispatchEvent(new PointerEvent("pointerdown", { clientX: 0 }));
	expect(events).toBe(0);
	expect(slider.input.value).toBe("65");
});
