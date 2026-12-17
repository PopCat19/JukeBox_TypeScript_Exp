// PMD Controls
//
// Purpose: Apply PMD dev ecfb0171 control geometry and state colors only to the dynamic editor theme.

export function buildPMDControlsCSS(): string {
	return `
:root.pmd-dynamic .beepboxEditor {
	--button-size: 28px;
	--border-radius-medium: 8px;
}
:root.pmd-dynamic .beepboxEditor button,
:root.pmd-dynamic .beepboxEditor select {
	box-sizing: border-box;
	font-weight: 500;
	line-height: 1.25;
	border-radius: 2048px;
	outline: 2px solid transparent;
	outline-offset: -2px;
	box-shadow: none;
}
:root.pmd-dynamic .beepboxEditor select {
	padding-inline: 8px;
	color: var(--primary-text);
}
:root.pmd-dynamic .beepboxEditor .menu select {
	padding-inline: var(--button-size);
}
:root.pmd-dynamic .beepboxEditor .presetButton {
	border: 0;
	padding-inline: 8px;
}
:root.pmd-dynamic .beepboxEditor .navigator-route,
:root.pmd-dynamic .beepboxEditor .selectableRow {
	border-radius: 8px;
	padding: 4px 8px;
}
:root.pmd-dynamic .beepboxEditor button:enabled:hover,
:root.pmd-dynamic .beepboxEditor select:enabled:hover {
	box-shadow: none;
	outline: 2px solid var(--primary-text);
	outline-offset: -2px;
}
:root.pmd-dynamic .beepboxEditor button:enabled:focus-visible,
:root.pmd-dynamic .beepboxEditor select:enabled:focus-visible {
	outline: 2px solid var(--cta-bg);
	outline-offset: -2px;
	box-shadow: none;
}
:root.pmd-dynamic .beepboxEditor select:enabled:open {
	outline: 2px solid var(--cta-bg);
}
:root.pmd-dynamic .beepboxEditor button:enabled:active {
	outline-color: transparent;
	box-shadow: none;
}
:root.pmd-dynamic .beepboxEditor .navigator-route.selectableRow.active,
:root.pmd-dynamic .beepboxEditor button.pmd-active,
:root.pmd-dynamic .beepboxEditor button[aria-pressed=true] {
	background: var(--cta-bg);
	color: var(--cta-fg);
	font-weight: 600;
}
:root.pmd-dynamic .beepboxEditor .navigator-route.selectableRow.active:enabled:hover,
:root.pmd-dynamic .beepboxEditor button.pmd-active:enabled:hover,
:root.pmd-dynamic .beepboxEditor button[aria-pressed=true]:enabled:hover {
	background: var(--primary-text);
	outline-color: transparent;
}
:root.pmd-dynamic .beepboxEditor .navigator-route.selectableRow.active:enabled:focus-visible,
:root.pmd-dynamic .beepboxEditor button.pmd-active:enabled:focus-visible,
:root.pmd-dynamic .beepboxEditor button[aria-pressed=true]:enabled:focus-visible {
	background: var(--hover-preview);
	outline-color: transparent;
}
:root.pmd-dynamic .beepboxEditor button:disabled,
:root.pmd-dynamic .beepboxEditor select:disabled {
	opacity: 1;
	background: var(--editor-background);
	color: var(--base03-muted);
	border: 0;
	outline: 2px solid var(--base03-muted);
	outline-offset: -2px;
	box-shadow: none;
}
:root.pmd-dynamic .beepboxEditor button.active:disabled,
:root.pmd-dynamic .beepboxEditor button.pmd-active:disabled,
:root.pmd-dynamic .beepboxEditor button[aria-pressed=true]:disabled {
	background: var(--base03-muted);
	color: var(--editor-background);
	outline: none;
}

:root.pmd-dynamic .beepboxEditor input[type=text],
:root.pmd-dynamic .beepboxEditor input[type=search],
:root.pmd-dynamic .beepboxEditor input[type=number],
:root.pmd-dynamic .beepboxEditor textarea {
	box-sizing: border-box;
	/* The palette prompt sets a base02 fill inline, hiding the resting border. */
	background-color: var(--editor-background) !important;
	color: var(--primary-text);
	border: 2px solid var(--input-box-outline);
	border-radius: 8px;
	padding-inline: 6px;
	font-family: var(--font-family);
	font-weight: 500;
	line-height: 1.25;
	outline: none;
}
/* Number steppers and search boxes set the legacy font size inline. */
:root.pmd-dynamic .beepboxEditor input[type=text],
:root.pmd-dynamic .beepboxEditor input[type=search],
:root.pmd-dynamic .beepboxEditor input[type=number] {
	height: var(--button-size);
	min-width: 40px;
	font-size: 12px !important;
}
:root.pmd-dynamic .beepboxEditor .navigator-route-search,
:root.pmd-dynamic .beepboxEditor .settings-area input[type=text] {
	height: var(--button-size) !important;
	border: 2px solid var(--input-box-outline) !important;
}
:root.pmd-dynamic .beepboxEditor input::placeholder,
:root.pmd-dynamic .beepboxEditor textarea::placeholder {
	color: var(--secondary-text);
	opacity: 1;
}
:root.pmd-dynamic .beepboxEditor input[type=number].modActive {
	border-color: var(--mod-color, var(--subtext));
}
:root.pmd-dynamic .beepboxEditor input[type=text]:enabled:hover,
:root.pmd-dynamic .beepboxEditor input[type=search]:enabled:hover,
:root.pmd-dynamic .beepboxEditor input[type=number]:enabled:hover,
:root.pmd-dynamic .beepboxEditor textarea:enabled:hover {
	border-color: var(--primary-text) !important;
}
:root.pmd-dynamic .beepboxEditor input[type=text]:enabled:focus,
:root.pmd-dynamic .beepboxEditor input[type=search]:enabled:focus,
:root.pmd-dynamic .beepboxEditor input[type=number]:enabled:focus,
:root.pmd-dynamic .beepboxEditor textarea:enabled:focus {
	border-color: var(--cta-bg) !important;
}
:root.pmd-dynamic .beepboxEditor input[aria-invalid=true]:enabled,
:root.pmd-dynamic .beepboxEditor textarea[aria-invalid=true]:enabled {
	border-color: var(--hover-preview) !important;
}
:root.pmd-dynamic .beepboxEditor input[type=text]:disabled,
:root.pmd-dynamic .beepboxEditor input[type=search]:disabled,
:root.pmd-dynamic .beepboxEditor input[type=number]:disabled,
:root.pmd-dynamic .beepboxEditor textarea:disabled {
	border-color: var(--base03-muted) !important;
	color: var(--base03-muted);
	outline: none;
}

:root.pmd-dynamic .beepboxEditor input[type=checkbox] {
	width: 28px;
	height: 16px;
	border: 2px solid var(--primary-text);
	border-radius: 2048px;
	background: var(--editor-background);
	outline: none;
}
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:enabled:hover {
	background: var(--ui-widget-background);
	border-color: var(--cta-bg);
}
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:enabled:focus-visible {
	background: var(--editor-background);
	border-color: var(--hover-preview);
}
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:checked,
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:indeterminate {
	border-color: transparent;
	background: var(--cta-bg);
}
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:indeterminate::before {
	content: "";
	position: absolute;
	inset: 0;
	margin: auto;
	width: 12px;
	height: 12px;
	clip-path: polygon(50% 10%, 100% 90%, 0 90%);
	background: var(--editor-background);
}
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:checked:enabled:hover,
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:indeterminate:enabled:hover {
	background: var(--primary-text);
	border-color: transparent;
}
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:checked:enabled:focus-visible,
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:indeterminate:enabled:focus-visible {
	background: var(--hover-preview);
	border-color: transparent;
}
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:disabled {
	border-color: var(--base03-muted);
	cursor: not-allowed;
}
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:checked:disabled,
:root.pmd-dynamic .beepboxEditor input[type=checkbox]:indeterminate:disabled {
	background: var(--base03-muted);
}
:root.pmd-dynamic .beepboxEditor label:has(> input[type=checkbox]),
:root.pmd-dynamic .beepboxEditor .pmdRealtimeRow {
	min-height: 28px;
	box-sizing: border-box;
	padding: 4px;
	border-radius: 8px;
	outline-offset: -2px;
}
:root.pmd-dynamic .beepboxEditor label:has(> input[type=checkbox]:enabled):hover,
:root.pmd-dynamic .beepboxEditor .pmdRealtimeRow:has(input:enabled):hover {
	outline: 2px solid var(--primary-text);
}
:root.pmd-dynamic .beepboxEditor label:has(> input[type=checkbox]:focus-visible),
:root.pmd-dynamic .beepboxEditor .pmdRealtimeRow:has(input:focus-visible) {
	outline: 2px solid var(--cta-bg);
}
/* Keep the 30px row pitch and the existing channel color hierarchy. */
:root.pmd-dynamic .beepboxEditor .settings-area .selectRow,
:root.pmd-dynamic .beepboxEditor .menu-area > * {
	margin-block: 1px;
}
:root.pmd-dynamic .beepboxEditor .playback-volume-container {
	min-width: 0;
}
:root.pmd-dynamic .beepboxEditor .operatorRow:not(.operator-details) {
	height: var(--button-size);
}
:root.pmd-dynamic .beepboxEditor .instrument-bar > button {
	border-radius: 8px;
}
:root.pmd-dynamic .beepboxEditor .instrument-bar > button:first-child {
	border-top-left-radius: 16px;
	border-bottom-left-radius: 16px;
}
:root.pmd-dynamic .beepboxEditor .instrument-bar > button.last-button {
	border-top-right-radius: 16px;
	border-bottom-right-radius: 16px;
}
:root.pmd-dynamic .beepboxEditor .filter-type-row .instrument-bar button,
:root.pmd-dynamic .beepboxEditor .settings-area .dropdown-button-tabler,
:root.pmd-dynamic .beepboxEditor .settings-area .zoom-button {
	height: var(--button-size);
}
:root.pmd-dynamic .beepboxEditor .settings-area .dropdown-button-tabler {
	width: 20px;
}
:root.pmd-dynamic .beepboxEditor .settings-area .zoom-button-sm {
	max-width: 20px;
	padding-inline: 4px;
}
:root.pmd-dynamic .beepboxEditor .instrument-settings-area select {
	color: inherit;
}
:root.pmd-dynamic .beepboxEditor .song-settings-area .editor-controls > .selectRow {
	margin-block: 0;
}
:root.pmd-dynamic .beepboxEditor button[data-pmd-role]:enabled:hover {
	outline-color: var(--primary-text) !important;
}
:root.pmd-dynamic .beepboxEditor button[data-pmd-role]:enabled:focus-visible {
	outline-color: var(--cta-bg) !important;
}
:root.pmd-dynamic .beepboxEditor button[data-pmd-role=primary]:enabled:hover {
	background: var(--primary-text) !important;
	outline-color: transparent !important;
}
:root.pmd-dynamic .beepboxEditor button[data-pmd-role=primary]:enabled:focus-visible {
	background: var(--hover-preview) !important;
	outline-color: transparent !important;
}
:root.pmd-dynamic .beepboxEditor button[data-pmd-role]:disabled {
	background: var(--editor-background) !important;
	color: var(--base03-muted) !important;
	outline-color: var(--base03-muted) !important;
}
:root.pmd-dynamic .beepboxEditor button[data-pmd-role=primary]:disabled {
	background: var(--base03-muted) !important;
	color: var(--editor-background) !important;
	outline: none !important;
}
/* Scale the knob travel with the available width, including rows revealed after init. */
:root.pmd-dynamic .beepboxEditor .slider-rail {
	--rail-left: calc((100% - 4px) * var(--rail-value));
	--rail-right: calc(100% - 4px - var(--rail-left));
	--rail-leading: max(0px, var(--rail-left) - 4px, var(--rail-left) / 2);
	--rail-trailing: max(0px, var(--rail-right) - 4px, var(--rail-right) / 2);
	--rail-paint: var(--cta-bg);
	height: 28px !important;
}
:root.pmd-dynamic .beepboxEditor .slider-rail:hover {
	--rail-paint: var(--primary-text);
}
:root.pmd-dynamic .beepboxEditor .slider-control + input[type=number] {
	margin-left: 8px !important;
	flex-shrink: 0;
}
:root.pmd-dynamic .beepboxEditor .slider-control:has(+ input[type=number]) {
	flex-shrink: 1 !important;
	min-width: 0;
}
:root.pmd-dynamic .beepboxEditor .limiterSliderRow {
	gap: 8px;
}
:root.pmd-dynamic .beepboxEditor .slider-control:focus-visible > .slider-rail,
:root.pmd-dynamic .beepboxEditor input:focus-visible + .slider-rail {
	--rail-paint: var(--hover-preview);
}
:root.pmd-dynamic .beepboxEditor .slider-rail:active {
	--rail-paint: var(--cta-bg);
}
:root.pmd-dynamic .beepboxEditor input:disabled + .slider-rail {
	--rail-paint: var(--base03-muted);
	cursor: not-allowed !important;
}
:root.pmd-dynamic .beepboxEditor .rail-knob,
:root.pmd-dynamic .beepboxEditor .rail-neutral,
:root.pmd-dynamic .beepboxEditor .slider-rail .slider-mod-indicator {
	top: 2px !important;
	height: 24px !important;
}
:root.pmd-dynamic .beepboxEditor .rail-knob {
	left: var(--rail-left) !important;
	transform: none !important;
	background: var(--rail-paint) !important;
}
:root.pmd-dynamic .beepboxEditor .rail-neutral {
	transform: translateX(-50%) !important;
	background: var(--slider-neutral) !important;
}
:root.pmd-dynamic .beepboxEditor .rail-bar {
	top: 8px !important;
	height: 12px !important;
}
:root.pmd-dynamic .beepboxEditor .rail-leading {
	border-radius: 2048px 4px 4px 2048px !important;
}
:root.pmd-dynamic .beepboxEditor .rail-trailing {
	border-radius: 4px 2048px 2048px 4px !important;
}
:root.pmd-dynamic .beepboxEditor .rail-fill {
	background: var(--rail-paint) !important;
}
:root.pmd-dynamic .beepboxEditor .rail-linear .rail-fill {
	width: var(--rail-leading) !important;
	transform: none !important;
}
:root.pmd-dynamic .beepboxEditor .rail-linear .rail-trailing {
	left: auto !important;
	right: 0;
	width: var(--rail-trailing) !important;
}
:root.pmd-dynamic .beepboxEditor .rail-delta .rail-leading {
	width: min(50%, var(--rail-leading)) !important;
}
:root.pmd-dynamic .beepboxEditor .rail-delta .rail-trailing {
	width: min(50%, var(--rail-trailing)) !important;
}
:root.pmd-dynamic .beepboxEditor .rail-delta .rail-fill.rail-leading {
	width: max(0px, var(--rail-leading) - 50%) !important;
}
:root.pmd-dynamic .beepboxEditor .rail-delta .rail-fill.rail-trailing {
	width: max(0px, var(--rail-trailing) - 50%) !important;
}
:root.pmd-dynamic .beepboxEditor .instrument-bar.toggle-group > button {
	height: 28px !important;
	font-size: 12px !important;
}
:root.pmd-dynamic .beepboxEditor .playback-volume-slider {
	flex: 1 1 0 !important;
	min-width: 0;
}
`;
}
