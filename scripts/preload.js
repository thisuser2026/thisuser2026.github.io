// Warm the cache for the images of the projects shown on this page, once the browser is idle.
window.addEventListener("load", () => {
	const idle = window.requestIdleCallback || (fn => setTimeout(fn, 800));

	idle(() => {
		const cache = [];

		document.querySelectorAll(".card[data-project]").forEach(card => {
			const project = PROJECTS[card.dataset.project];
			if (!project) return;

			const { base, total } = project.images;

			for (let i = 2; i <= total; i++) {   // image 1 is already the card background
				const img = new Image();
				img.src = `${base}-${i}.webp`;
				cache.push(img);
			}
		});

		window.__imagePreloadCache = cache; // prevent garbage collection
	});
});
