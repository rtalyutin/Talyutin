// @ts-check

/**
 * @typedef {"left" | "right"} Side
 * @typedef {{year: number, elapsed: string, period: string, heading: string, note: string, link: string}} View
 * @typedef {{button: HTMLButtonElement, frame: HTMLButtonElement, image: HTMLImageElement,
 * year: HTMLElement, desired: number, shown: number, loading: boolean, url: string}} Plate
 */

/**
 * @template {keyof HTMLElementTagNameMap} Tag
 * @param {string} id
 * @param {Tag} tag
 * @returns {HTMLElementTagNameMap[Tag]}
 */
function element(id, tag) {
	const part = document.getElementById(id);
	if (!part || part.localName !== tag) throw new Error(`Missing ${id}`);
	return /** @type {HTMLElementTagNameMap[Tag]} */ (part);
}

/** @param {Side} side @param {number} desired @returns {Plate} */
function plate(side, desired) {
	return {
		button: element(`select-${side}`, "button"),
		frame: element(`${side}-picture`, "button"),
		image: element(side, "img"),
		year: element(`year-${side}`, "strong"),
		desired,
		shown: -1,
		loading: false,
		url: "",
	};
}

/** @type {View[]} */
const entries = JSON.parse(element("data", "script").textContent || "[]");
const last = entries.length - 1;
const plates = { left: plate("left", 0), right: plate("right", last) };
const timeline = element("timeline", "input");
const seam = element("seam", "input");
const eventsPanel = element("events", "dialog");
const help = element("details", "dialog");
const large = element("large", "dialog");
const directory = element("directory", "dialog");
const biography = element("biography", "dialog");
const largeImage = element("large-view", "img");
const scrollBox = element("scroll", "div");
const errorLabel = element("error", "p");
const forward = ["after", "next-large", "bio-next"].map((id) =>
	element(id, "button"),
);
const back = ["before", "prev-large", "bio-prev"].map((id) =>
	element(id, "button"),
);
const sideBySide = element("side", "button");
const curtain = element("curtain", "button");
const zoom = element("zoom", "button");
const control = document.documentElement;

/** @type {Side} */
let active = "right";

/** @param {number} year */
function objectUrl(year) {
	return new URL("/pereslavl/" + year + ".webp", location.origin).href;
}

function showLarge() {
	const p = plates[active];
	if (!large.open || p.shown < 0) return;
	const year = String(entries[p.shown].year);
	if (largeImage.src !== p.url) largeImage.src = p.url;
	element("large-year", "strong").textContent = year;
	largeImage.alt = `Переславль-Залесский в ${year} году`;
}

/**
 * At most one decode per side. Requests received during a drag are collapsed
 * to the last position. Superseded URLs never reach a visible picture.
 * @param {Plate} p
 */
async function refresh(p) {
	if (p.loading || p.shown === p.desired) {
		showLarge();
		return;
	}
	p.loading = true;
	p.frame.setAttribute("aria-busy", "true");
	try {
		while (p.shown !== p.desired) {
			const reading = p.desired;
			const year = entries[reading].year;
			const next = objectUrl(year);
			const photo = new Image();
			photo.src = next;
			try {
				await photo.decode();
			} catch (error) {
				if (reading !== p.desired) continue;
				throw error;
			}
			if (reading !== p.desired) {
				continue;
			}
			p.image.src = next;
			p.image.alt = `Вид города и озера в ${year} году`;
			p.image.dataset.year = String(year);
			p.shown = reading;
			if (plates.left.shown >= 0 && plates.right.shown >= 0) errorLabel.hidden = true;
			p.url = next;
			showLarge();
			if (p === plates[active]) showBiography();
		}
	} catch (error) {
		errorLabel.hidden = false;
		if (p.shown >= 0 && p.desired !== p.shown) {
			p.desired = p.shown;
			render();
			if (biography.open)
				element("bio-status", "div").textContent = errorLabel.textContent;
		}
		console.error(error);
	} finally {
		p.loading = false;
		p.frame.setAttribute("aria-busy", "false");
	}
}

/** @param {number} index */
function offset(index) {
	return `${(100 * index) / last}%`;
}

function render() {
	element("object-label", "span").hidden = true;
	const index = plates[active].desired;
	const second = plates[active === "left" ? "right" : "left"].desired;
	const now = entries[index];
	const where = active === "left" ? "слева" : "справа";
	for (const p of Object.values(plates)) {
		const selected = p === plates[active];
		p.button.setAttribute("aria-pressed", String(selected));
		p.frame.setAttribute("aria-pressed", String(selected));
		p.year.textContent = String(entries[p.desired].year);
		void refresh(p);
	}
	timeline.value = String(index);
	timeline.setAttribute("aria-label", `Год ${where}`);
	timeline.setAttribute("aria-valuetext", String(now.year));
	const progress = element("progress", "i");
	progress.style.left = offset(Math.min(index, second));
	progress.style.width = offset(Math.abs(index - second));
	element("mark", "b").style.left = offset(second);
	for (const button of forward) button.disabled = index === last;
	for (const button of back) button.disabled = index === 0;
	element("period", "div").textContent = `${now.period}  ·  ${where}`;
	element("heading", "h2").textContent = now.heading;
	element("note", "p").textContent = now.note;
	element("elapsed", "span").textContent = now.elapsed;
	element("enlarge", "button").title = `Увеличить кадр ${now.year} года`;
	element("chosen-side", "p").textContent = `Изменить вид ${where}`;
	showBiography();
	for (const choice of document.querySelectorAll(".choices button")) {
		choice.setAttribute(
			"aria-current",
			String(choice.getAttribute("data-year") === String(now.year)),
		);
	}
}

/** @param {number} index */
function choose(index) {
	plates[active].desired = Math.max(0, Math.min(index, last));
	render();
}

/** @param {Side} side */
function activate(side) {
	active = side;
	render();
}

/** @param {boolean} split */
function mode(split) {
	control.dataset.view = split ? "curtain" : "side";
	sideBySide.setAttribute("aria-pressed", String(!split));
	curtain.setAttribute("aria-pressed", String(split));
	for (const p of Object.values(plates)) p.frame.disabled = split;
}

/** @param {boolean} natural */
function magnify(natural) {
	scrollBox.classList.toggle("expanded", natural);
	zoom.textContent = natural ? "Целиком" : "100%";
	zoom.setAttribute("aria-pressed", String(natural));
	// Centre in the same event as the zoom. A delayed scroll would move the
	// object between the next pointerdown and click.
	scrollBox.scrollLeft = (scrollBox.scrollWidth - scrollBox.clientWidth) * 0.5;
	scrollBox.scrollTop =
		(scrollBox.scrollHeight - scrollBox.clientHeight) * 0.55;
}

function enlarge() {
	large.showModal();
	showLarge();
	magnify(false);
}

function bind() {
	timeline.max = String(last);
	for (const fraction of [0, 0.25, 0.5, 0.75, 1]) {
		const at = Math.round(fraction * last);
		const tick = document.createElement("span");
		tick.style.left = offset(at);
		tick.textContent = String(entries[at].year);
		element("ticks", "div").append(tick);
	}
	entries.forEach((v, index) => {
		if (!v.link) return;
		const jump = document.createElement("button");
		jump.type = "button";
		jump.dataset.year = String(v.year);
		const key = document.createElement("strong");
		key.textContent = String(v.year);
		jump.append(key, v.link);
		jump.addEventListener("click", () => {
			eventsPanel.close();
			choose(index);
		});
		element("choices", "div").append(jump);
	});
	timeline.addEventListener("input", () => choose(timeline.valueAsNumber));
	seam.addEventListener("input", () => {
		control.style.setProperty("--seam", `${seam.value}%`);
		seam.setAttribute("aria-valuetext", `Слева ${seam.value}%`);
	});
	sideBySide.addEventListener("click", () => mode(false));
	curtain.addEventListener("click", () => mode(true));
	for (const slot of [plates.left, plates.right]) {
		const side = slot === plates.left ? "left" : "right";
		slot.button.addEventListener("click", () => activate(side));
		slot.frame.addEventListener("click", (event) => {
			activate(side);
			if (event.detail > 0) pickAt(event, slot.image);
		});
		slot.frame.addEventListener("dblclick", enlarge);
	}
	element("swap", "button").addEventListener("click", () => {
		[plates.left.desired, plates.right.desired] = [
			plates.right.desired,
			plates.left.desired,
		];
		activate(active === "right" ? "left" : "right");
	});
	for (const button of forward)
		button.addEventListener("click", () => choose(plates[active].desired + 1));
	for (const button of back)
		button.addEventListener("click", () => choose(plates[active].desired - 1));
	element("chapters", "button").addEventListener("click", () => {
		eventsPanel.showModal();
		eventsPanel.scrollTop = 0;
	});
	element("about", "button").addEventListener("click", () => {
		help.showModal();
		help.scrollTop = 0;
	});
	element("enlarge", "button").addEventListener("click", enlarge);
	zoom.addEventListener("click", () =>
		magnify(!scrollBox.classList.contains("expanded")),
	);
	largeImage.addEventListener("click", (event) => {
		if (!pickAt(event, largeImage))
			magnify(!scrollBox.classList.contains("expanded"));
	});
	large.addEventListener("close", () => largeImage.removeAttribute("src"));
	for (const dialog of [eventsPanel, help, large, biography, directory]) {
		dialog
			.querySelector(".close")
			?.addEventListener("click", () => dialog.close());
		dialog.addEventListener("click", (e) => {
			if (e.target !== dialog) return;
			const r = dialog.getBoundingClientRect();
			if (
				e.clientX < r.left ||
				e.clientX > r.right ||
				e.clientY < r.top ||
				e.clientY > r.bottom
			)
				dialog.close();
		});
	}
	document.addEventListener("keydown", (event) => {
		if (
			event.altKey ||
			event.ctrlKey ||
			event.metaKey ||
			eventsPanel.open ||
			help.open ||
			directory.open ||
			event.target instanceof HTMLInputElement
		)
			return;
		const index = plates[active].desired;
		const keys = new Map([
			["ArrowLeft", index - 1],
			["ArrowRight", index + 1],
			["Home", 0],
			["End", last],
		]);
		const match = keys.get(event.key);
		if (match !== undefined) {
			event.preventDefault();
			choose(match);
		}
	});
	mode(window.matchMedia("(max-width: 720px)").matches);
	render();
}

document.addEventListener("DOMContentLoaded", bind);

// @ts-check

/**
 * @typedef {{name:string, path:string, portrait:string}} Model
 * @typedef {{id:string, model:string, start:number, end:number, origin:string,
 * first:number, last:number, best:number, phases?:number[], fleet?:boolean}} Placement
 * @typedef {{fact:string, choice:string, refs:number[]}} Note
 * @typedef {{width:number, height:number, calendar:number[], examples:number[], objects:Record<number,Placement>,
 * models:Record<string,Model>, notes:Record<string,Note>}} Profiles
 */

/** @param {string} id */
async function inflate(id) {
	const response = await fetch("/pereslavl/" + id + ".bin");
	if (!response.ok || !response.body) throw new Error("Missing " + id);
	const input = response.body;
	return new Response(
		input.pipeThrough(new DecompressionStream("gzip")),
	).arrayBuffer();
}

/** One mutable map, including when seeking backwards. Patches contain no images. */
class VisibilityMap {
	/** @param {ArrayBuffer} bytes @param {Profiles} data */
	constructor(bytes, data) {
		this.map = new Uint32Array(data.width * data.height);
		this.frame = -1;
		this.patches = [];
		const words = new Uint32Array(bytes);
		const view = new DataView(bytes);
		let at = 0;
		for (let frame = 0; frame < entries.length; frame++) {
			const count = view.getUint32(4 * at++, true);
			if (count > this.map.length || at + 2 * count > words.length)
				throw new Error("Invalid patch length");
			let offset = 0;
			for (let i = 0; i < count; i++) {
				const gap = view.getUint32(4 * (at + i), true);
				offset += gap;
				if (offset >= this.map.length || (i > 0 && !gap))
					throw new Error("Invalid pixel offset");
				words[at + i] = offset;
				words[at + count + i] = view.getUint32(4 * (at + count + i), true);
			}
			this.patches.push({
				offsets: words.subarray(at, at + count),
				values: words.subarray(at + count, at + 2 * count),
			});
			at += 2 * count;
		}
		if (at !== words.length) throw new Error("Extra pixel data");
	}
	/** @param {number} index */
	at(index) {
		if (!Number.isInteger(index) || index < 0 || index >= this.patches.length)
			throw new RangeError("Missing frame");
		while (index !== this.frame) {
			const step = index > this.frame ? 1 : -1;
			const patch = this.patches[step > 0 ? this.frame + 1 : this.frame];
			for (let i = 0; i < patch.offsets.length; i++) {
				this.map[patch.offsets[i]] ^= patch.values[i];
			}
			this.frame += step;
		}
		return this.map;
	}
}

const explore = element("explore", "button");
const hint = element("pick-hint", "p");
const searchBox = element("find-object", "input");
const examples = element("examples", "button");
const inFrame = element("in-frame", "button");
const moreResults = element("more-results", "button");
const bioRange = element("bio-range", "input");
const bioScroll = element("bio-scroll", "div");
const bioImage = element("bio-image", "img");
const bioZoom = element("bio-zoom", "button");
const pin = element("pin", "span");
const firstSeen = element("first-seen", "button");
const lastSeen = element("last-seen", "button");
const pickPrompt =
	"Нажмите на здание, дерево или судно, чтобы открыть его историю.";

/** @type {Profiles} */
let profiles;
/** @type {VisibilityMap} */
let visibility;
let selected = 0;
let previewAt = -1;
let shownRecord = 0;
let showingFrame = false;
/** @type {number[]} */
let visibleIds = [];
/** @type {Map<string, number>} */
const byCode = new Map();
/** @type {number[]} */
let matches = [];
let displayedCount = 0;

/** @param {HTMLImageElement} image @param {number} id */
function modelImage(image, id) {
	const model = profiles.models[profiles.objects[id].model];
	image.src = `data:image/webp;base64,${model.portrait}`;
}

/** @param {number} id */
function nameFor(id) {
	const obj = profiles.objects[id];
	return obj.fleet
		? "Судно потешной флотилии"
		: profiles.models[obj.model].name;
}

/** @param {MouseEvent} event @param {HTMLImageElement} image @param {Plate} p */
function idAt(event, image, p) {
	if (
		!visibility ||
		p.shown < 0 ||
		p.shown !== p.desired ||
		!image.complete ||
		image.src !== p.url
	)
		return 0;
	const r = image.getBoundingClientRect();
	const { width, height } = profiles;
	// The large viewer may have letterboxing on a narrow phone.
	const scale = Math.min(r.width / width, r.height / height);
	const x = Math.floor(
		(event.clientX - r.left - r.width / 2) / scale + width / 2,
	);
	const y = Math.floor(
		(event.clientY - r.top - r.height / 2) / scale + height / 2,
	);
	if (x < 0 || y < 0 || x >= width || y >= height) return 0;
	return visibility.at(p.shown)[y * width + x];
}

/** @param {MouseEvent} event @param {HTMLImageElement} image */
function pickAt(event, image) {
	const id = idAt(event, image, plates[active]);
	if (id) {
		openBiography(id, plates[active].shown);
		return true;
	}
	if (!biography.open && visibility)
		hint.textContent =
			"Здесь нет отдельного объекта. Попробуйте нажать на крышу или откройте «Объекты».";
	return false;
}

function bindHover() {
	const stage = element("pictures", "div");
	const label = element("object-label", "span");
	stage.addEventListener("pointerleave", () => {
		label.hidden = true;
	});
	stage.addEventListener("pointermove", (event) => {
		if (event.pointerType !== "mouse" || event.buttons) {
			label.hidden = true;
			return;
		}
		const bounds = stage.getBoundingClientRect();
		const x = event.clientX - bounds.left;
		const y = event.clientY - bounds.top;
		const split =
			control.dataset.view === "curtain" ? seam.valueAsNumber / 100 : 0.5;
		const p = x < bounds.width * split ? plates.left : plates.right;
		const id = idAt(event, p.image, p);
		label.hidden = !id;
		if (!id) return;
		label.textContent = nameFor(id);
		label.style.left = `${Math.max(0, Math.min(x - 22, bounds.width - label.offsetWidth))}px`;
		label.style.top = `${y > label.offsetHeight + 20 ? y - label.offsetHeight - 17 : y + 20}px`;
	});
}

function bindCurtain() {
	// Native range input moves its thumb on pointerdown. A tap must select
	// the view that was under the finger before that movement.
	let seamBefore = 50;
	/** @type {PointerEvent | null} */
	let start = null;
	seam.addEventListener("pointerdown", (event) => {
		seamBefore = seam.valueAsNumber;
		start = event.isPrimary && event.button === 0 ? event : null;
	});
	seam.addEventListener("pointercancel", () => {
		start = null;
	});
	seam.addEventListener("pointermove", (event) => {
		if (
			start &&
			Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY) >
				5
		)
			start = null;
	});
	// Touching a native slider can emit input/change without a click.
	seam.addEventListener("pointerup", (event) => {
		if (!start || start.pointerId !== event.pointerId) return;
		const downX = start.clientX;
		start = null;
		const r = seam.getBoundingClientRect();
		const boundary = r.left + (r.width * seamBefore) / 100;
		if (Math.abs(downX - boundary) < 3) return;
		seam.valueAsNumber = seamBefore;
		seam.dispatchEvent(new Event("input"));
		activate(downX < boundary ? "left" : "right");
		pickAt(event, plates[active].image);
	});
}

/** @param {number} id @param {number} index */
function openBiography(id, index) {
	const wasOpen = biography.open;
	if (directory.open) directory.close();
	selected = id;
	previewAt = profiles.objects[id].best < 0 ? index : -1;
	shownRecord = 0;
	if (!wasOpen) {
		biography.showModal();
		setMapScale(window.matchMedia("(max-width: 720px)").matches);
	}
	element("bio-info", "section").scrollTop = 0;
	element("bio-layout", "div").scrollTop = 0;
	element("implementation", "details").open = false;
	biography.scrollTop = 0;
	hint.textContent = pickPrompt;
	if (index === plates[active].shown) showBiography();
	else choose(index);
}

/** @param {number} id */
function phaseButtons(id) {
	const record = profiles.objects[id];
	const ids = record.phases || [];
	const block = element("history", "div");
	const row = element("phases", "div");
	row.replaceChildren();
	block.hidden = !ids.length;
	if (!ids.length) return;
	element("history-title", "h3").textContent = ids.every((key) =>
		profiles.objects[key].model.startsWith("spas"),
	)
		? "Облики собора"
		: "На этом месте";
	for (const number of ids) {
		const other = profiles.objects[number];
		const button = document.createElement("button");
		button.type = "button";
		button.dataset.id = other.id;
		const image = new Image();
		image.alt = "";
		modelImage(image, number);
		const label = document.createElement("span");
		label.textContent = String(Math.floor(other.start));
		button.append(image, label);
		const action =
			other.best < 0
				? "отдельного снимка нет"
				: `снимок ${entries[other.best].year} года`;
		button.title = `${nameFor(number)} · ${action}`;
		button.setAttribute("aria-label", button.title);
		button.addEventListener("click", () => {
			selected = number;
			previewAt = other.best < 0 ? plates[active].shown : -1;
			choose(other.best < 0 ? plates[active].shown : other.best);
		});
		row.append(button);
	}
}

/** @param {number} id */
function markLifetimes(id) {
	const periods = profiles.objects[id].phases || [id];
	const empty = "#415b52";
	const stops = [empty];
	/** @param {number} year */
	function position(year) {
		const fraction =
			(year - entries[0].year) / (entries[last].year - entries[0].year);
		return `${Math.max(0, Math.min(1, fraction)) * 100}%`;
	}
	for (const number of periods) {
		const row = profiles.objects[number];
		const left = position(row.start);
		const right = position(row.end);
		const colour = number === id ? "var(--copper)" : "#8bc3ab";
		stops.push(
			`${empty} ${left}`,
			`${colour} ${left} ${right}`,
			`${empty} ${right}`,
		);
	}
	bioRange.style.backgroundImage = `linear-gradient(to right,${stops.join(",")})`;
}

/** @param {number} id */
function explain(id) {
	const obj = profiles.objects[id];
	const note = profiles.notes[obj.fleet ? "flotilla" : obj.model];
	const model = profiles.models[obj.model];
	markLifetimes(id);
	element("object-title", "h2").textContent = nameFor(id);
	const from =
		obj.start <= entries[0].year
			? "с начала фильма"
			: `с ${Math.floor(obj.start)} г.`;
	const to =
		obj.end > entries[last].year
			? "до конца фильма"
			: `до ${Math.ceil(obj.end)} г.`;
	element("lifespan", "p").textContent =
		obj.start <= entries[0].year && obj.end > entries[last].year
			? "В сцене на протяжении всего фильма"
			: `В сцене · ${from} ${to}`;
	modelImage(element("portrait", "img"), id);
	firstSeen.hidden = obj.first < 0;
	lastSeen.hidden = obj.first === obj.last;
	if (obj.first >= 0) {
		firstSeen.textContent = `Первый вид · ${entries[obj.first].year}`;
		lastSeen.textContent = `Последний · ${entries[obj.last].year}`;
	}
	element("fact-label", "h3").textContent = note.fact
		? "Что известно"
		: "Границы точности";
	element("fact", "p").textContent =
		note.fact || "В реестре атласа нет источника об этом конкретном объекте.";
	const sources = element("sources", "ol");
	sources.replaceChildren();
	for (const ref of note.refs) {
		const item = element(`ref-${ref}`, "li").cloneNode(true);
		if (item instanceof HTMLLIElement) {
			item.removeAttribute("id");
			item.value = ref;
			sources.append(item);
		}
	}
	element("choice", "p").textContent = note.choice;
	element("object-id", "dd").textContent = obj.id;
	const extra = obj.fleet
		? " · river/sailing.py · courses"
		: obj.model === "auto"
			? " · river/driving.py · apply"
			: "";
	element("rule", "dd").textContent =
		`river/episode.py · Episode.${obj.origin}${extra}`;
	element("mesh", "dd").textContent =
		`river/catalogue.py · create_models · ${model.path}`;
	if (!shownRecord) phaseButtons(id);
	shownRecord = id;
}

/** @param {boolean} zoomed */
function setMapScale(zoomed) {
	bioScroll.classList.toggle("expanded", zoomed);
	bioZoom.setAttribute("aria-pressed", String(zoomed));
	element("bio-scale", "span").textContent = zoomed ? "Весь кадр" : "Ближе";
}

function centerPin() {
	if (pin.hidden || !biography.open) return;
	bioScroll.scrollLeft = pin.offsetLeft - bioScroll.clientWidth / 2;
	bioScroll.scrollTop = pin.offsetTop - bioScroll.clientHeight / 2;
}

/** @param {number} id @param {Uint32Array} pixels */
function markObject(id, pixels) {
	const first = pixels.indexOf(id);
	pin.hidden = first < 0;
	if (pin.hidden) return;
	const { width, height } = profiles;
	const end = pixels.lastIndexOf(id);
	let left = width;
	let right = 0;
	for (let i = first; i <= end; i++) {
		if (pixels[i] !== id) continue;
		left = Math.min(left, i % width);
		right = Math.max(right, i % width);
	}
	const top = Math.floor(first / width);
	const bottom = Math.floor(end / width);
	pin.style.left = `${(50 * (left + right + 1)) / width}%`;
	pin.style.top = `${(50 * (top + bottom + 1)) / height}%`;
	pin.style.width = `${(100 * (Math.max(right - left, bottom - top) + 10)) / width}%`;
	centerPin();
}

function showBiography() {
	if (!biography.open || !selected) return;
	const p = plates[active];
	bioRange.value = String(p.desired);
	bioRange.setAttribute("aria-valuetext", String(entries[p.desired].year));
	const layout = element("bio-layout", "div");
	layout.setAttribute("aria-busy", String(p.shown !== p.desired));
	// A newly selected object's controls must never act on the previous card.
	layout.inert = !shownRecord && p.shown !== p.desired;
	if (p.shown !== p.desired) return;
	const index = p.shown;
	const year = entries[index].year;
	const time = profiles.calendar[index];
	const phases = profiles.objects[selected].phases || [selected];
	// Animation years and screen labels are distinct, including on transition frames.
	if (index !== previewAt) previewAt = -1;
	const current =
		index === previewAt
			? selected
			: phases.find((number) => {
					const row = profiles.objects[number];
					return (
						Math.fround(row.start) <= Math.fround(time) &&
						Math.fround(time) < Math.fround(row.end)
					);
				});
	const id = current ?? selected;
	if (shownRecord !== id) explain(id);
	bioImage.alt = `Переславль в ${year} году`;
	if (bioImage.src !== p.url) bioImage.src = p.url;
	bioImage.dataset.year = String(year);
	element("bio-year", "strong").textContent = String(year);
	markObject(id, visibility.at(index));
	const state = element("bio-status", "div");
	const first = profiles.objects[phases[0]];
	const final = profiles.objects[phases[phases.length - 1]];
	const missing =
		time < first.start
			? "До появления объекта"
			: time >= final.end
				? "Объект уже исчез из сцены"
				: "Перерыв между постройками";
	state.textContent =
		index === previewAt
			? "В атласе нет отдельного снимка этого объекта"
			: !current
				? `${missing} · ${year}`
				: pin.hidden
					? `На снимке ${year} года объект скрыт`
					: `На снимке · ${year}`;
	state.dataset.visible = String(!pin.hidden);
	for (const button of element("phases", "div").querySelectorAll("button"))
		button.setAttribute(
			"aria-current",
			String(!!current && button.dataset.id === profiles.objects[current].id),
		);
}

function nextResults() {
	const pixels = visibility.at(plates[active].shown);
	const list = element("catalog", "div");
	const page = matches.slice(displayedCount, displayedCount + 24);
	for (const id of page) {
		const obj = profiles.objects[id];
		const button = document.createElement("button");
		button.type = "button";
		button.dataset.id = obj.id;
		const image = new Image();
		image.alt = "";
		modelImage(image, id);
		const title = document.createElement("span");
		const ident = document.createElement("small");
		ident.textContent = obj.id;
		title.append(nameFor(id), ident);
		const at =
			showingFrame || pixels.includes(id) ? plates[active].shown : obj.best;
		const date = document.createElement("strong");
		date.textContent = at < 0 ? "Без снимка" : String(entries[at].year);
		button.append(image, title, date);
		button.addEventListener("click", () =>
			openBiography(id, at < 0 ? plates[active].shown : at),
		);
		list.append(button);
	}
	displayedCount += page.length;
	moreResults.hidden = displayedCount >= matches.length;
}

/** @param {string} value */
function normalizeName(value) {
	return value.toLowerCase().replaceAll("ё", "е");
}

function listObjects() {
	const index = plates[active].shown;
	const query = normalizeName(searchBox.value.trim());
	examples.setAttribute("aria-pressed", String(!showingFrame));
	inFrame.setAttribute("aria-pressed", String(showingFrame));
	inFrame.textContent = `На снимке ${entries[index].year} г.`;
	const exact = byCode.get(query);
	const ids = showingFrame ? visibleIds : exact ? [exact] : profiles.examples;
	const nameQuery = query.replace(/[\s-]+/g, " ");
	matches = ids.filter(
		(id) =>
			!query ||
			profiles.objects[id].id.includes(query) ||
			normalizeName(nameFor(id)).replaceAll("-", " ").includes(nameQuery),
	);
	element("results", "p").textContent = matches.length
		? `Найдено ${matches.length.toLocaleString("ru-RU")} · Справа указан год снимка`
		: "Совпадений нет. Измените запрос или выберите другой вид.";
	element("catalog", "div").replaceChildren();
	displayedCount = 0;
	nextResults();
}

function openDirectory() {
	if (
		plates[active].shown < 0 ||
		plates[active].shown !== plates[active].desired
	)
		return;
	searchBox.value = "";
	showingFrame = false;
	const frame = new Set(visibility.at(plates[active].shown));
	frame.delete(0);
	visibleIds = Array.from(frame).sort((a, b) => a - b);
	listObjects();
	directory.showModal();
	directory.scrollTop = 0;
}

async function enableObjects() {
	try {
		const [text, patches] = await Promise.all([
			inflate("profiles"),
			inflate("visibility"),
		]);
		profiles = JSON.parse(new TextDecoder().decode(text));
		if (
			profiles.calendar.length !== entries.length ||
			profiles.width !== 810 ||
			profiles.height !== 1440
		)
			throw new Error("Mismatched atlas and objects");
		visibility = new VisibilityMap(patches, profiles);
		for (const [id, obj] of Object.entries(profiles.objects))
			byCode.set(obj.id, Number(id));
	} catch (error) {
		hint.textContent =
			"Не удалось открыть истории объектов. Обновите страницу в современном браузере.";
		console.error(error);
		return;
	}
	explore.disabled = false;
	hint.textContent = pickPrompt;
	explore.addEventListener("click", openDirectory);
	element("change-object", "button").addEventListener("click", openDirectory);
	searchBox.addEventListener("input", listObjects);
	for (const button of [examples, inFrame]) {
		button.addEventListener("click", () => {
			showingFrame = button === inFrame;
			listObjects();
		});
	}
	moreResults.addEventListener("click", nextResults);
	bioRange.max = String(last);
	bioRange.addEventListener("input", () => choose(bioRange.valueAsNumber));
	firstSeen.addEventListener("click", () =>
		choose(profiles.objects[shownRecord].first),
	);
	lastSeen.addEventListener("click", () =>
		choose(profiles.objects[shownRecord].last),
	);
	bioZoom.addEventListener("click", () => {
		// On narrow screens the reader may have scrolled past the map to a phase.
		element("bio-layout", "div").scrollTop = 0;
		setMapScale(!bioScroll.classList.contains("expanded"));
		centerPin();
	});
	new ResizeObserver(centerPin).observe(bioScroll);
	bioImage.addEventListener("click", (event) => pickAt(event, bioImage));
	biography.addEventListener("close", () => {
		if (!biography.open) bioImage.removeAttribute("src");
	});
	bindCurtain();
	bindHover();
}

void enableObjects();
