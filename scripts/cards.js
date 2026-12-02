// Enhances the project cards using the data in project-data.js:
//  - adds the date and an "N images" / "In progress" badge
//  - makes each card reachable and openable from the keyboard
document.querySelectorAll(".card[data-project]").forEach(card => {
	const project = PROJECTS[card.dataset.project];
	if (!project) return;

	const inProgress = /work in progress/i.test(project.date);
	const gradient = card.querySelector(".card-gradient");

	if (gradient && !inProgress) {
		const meta = document.createElement("p");
		meta.className = "card-meta";
		meta.textContent = project.date;
		gradient.appendChild(meta);
	}

	let badgeText = "";
	if (inProgress) badgeText = "In progress";
	else if (project.images.total > 1) badgeText = `${project.images.total} images`;

	if (badgeText) {
		const badge = document.createElement("span");
		badge.className = "card-badge" + (inProgress ? " card-badge-wip" : "");
		badge.textContent = badgeText;
		card.appendChild(badge);
	}

	const name = card.querySelector(".card-text");
	card.setAttribute("tabindex", "0");
	card.setAttribute("role", "button");
	card.setAttribute("aria-haspopup", "dialog");
	card.setAttribute("aria-label", `${name ? name.textContent : project.title}, open details`);

	card.addEventListener("keydown", event => {
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			card.click();
		}
	});
});
