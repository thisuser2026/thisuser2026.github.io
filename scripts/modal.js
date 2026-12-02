const modal = document.getElementById("art-modal");

const image   = modal.querySelector(".slideshow-feature");
const left    = modal.querySelector(".slideshow-left");
const right   = modal.querySelector(".slideshow-right");
const counter = modal.querySelector(".slideshow-counter");
const counterText = modal.querySelector(".slideshow-ID");
const video = modal.querySelector(".modal-video");   // only exists on the Animations page

const titleEl = modal.querySelector("#modal-title");
const dateEl  = modal.querySelector("#modal-date");
const descEl  = modal.querySelector("#modal-description");

let current = 1;
let total = 1;
let base = "";
let title = "";


function updateImage() {
	image.src = `${base}-${current}.webp`;
	image.alt = total > 1 ? `${title}, image ${current} of ${total}` : title;
	counterText.textContent = `${current}/${total}`;

	left.style.visibility  = current === 1     ? "hidden" : "visible";
	right.style.visibility = current === total ? "hidden" : "visible";
}

function updateVideo() {
	if (!video) return;
	video.src = `${base}.webm`;
	video.load();
}

function previous() {
	if (current > 1) {
		current--;
		updateImage();
	}
}

function next() {
	if (current < total) {
		current++;
		updateImage();
	}
}

left.addEventListener("click", previous);
right.addEventListener("click", next);

// Arrow keys step through images while the modal is open.
document.addEventListener("keydown", event => {
	if (!modal.classList.contains("show")) return;
	if (event.key === "ArrowLeft")  previous();
	if (event.key === "ArrowRight") next();
});

// Swipe left/right on touch screens.
let touchStartX = null;
modal.addEventListener("touchstart", event => {
	touchStartX = event.touches[0].clientX;
}, { passive: true });

modal.addEventListener("touchend", event => {
	if (touchStartX === null || !event.target.closest(".slideshow")) return;
	const dx = event.changedTouches[0].clientX - touchStartX;
	touchStartX = null;
	if (Math.abs(dx) < 50) return;
	if (dx > 0) previous(); else next();
}, { passive: true });


modal.addEventListener("show.bs.modal", event => {
	const card = event.relatedTarget;
	if (!card) return;

	const key  = card.dataset.project;
	const project = PROJECTS[key];

	if (!project) {
		console.warn(`No project data for key: ${key}`);
		return;
	}

	title = project.title;
	titleEl.textContent = project.title;

	const inProgress = /work in progress/i.test(project.date);
	dateEl.textContent = inProgress ? "In progress" : project.date;
	dateEl.classList.toggle("is-wip", inProgress);

	descEl.innerHTML = project.description;

	descEl.querySelectorAll(".modal-button").forEach(btn => btn.remove());

	project.downloads.forEach(d => {
		descEl.insertAdjacentHTML("beforeend", `
			<a class="modal-button" target="_blank" rel="noopener" href="${d.href}">
				<img src="assets/icons/${d.icon}.svg" alt=""/>
				<p>${d.text}</p>
			</a>
		`);
	});

	base  = project.images.base;
	total = project.images.total;
	current = 1;

	image.dataset.base  = base;
	image.dataset.total = total;

	const visibility = total === 1 ? "hidden" : "visible";
	left.style.visibility  = visibility;
	right.style.visibility = visibility;
	counter.style.visibility = visibility;

	updateImage();
	updateVideo();

	for (let i = 1; i <= total; i++) {
		const img = new Image();
		img.src = `${base}-${i}.webp`;
	}
});


modal.addEventListener("hidden.bs.modal", () => {
	current = 1;
	if (video) {
		video.pause();
		video.currentTime = 0;
	}
});
