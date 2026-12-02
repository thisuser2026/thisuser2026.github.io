history.scrollRestoration = 'auto';

var menuButton = document.getElementById("menuButton");
var menu = document.getElementById("menu");
var menuOpen = 0;
var desktopWidth = window.matchMedia("(min-width: 762px)");

window.onresize = reportWindowSize;

function showMenu() {
	menuButton.style.opacity = "1";
	menu.style.height = menu.scrollHeight + "px";
	menu.style.borderBottomColor = "var(--line)";
	menuButton.setAttribute("aria-expanded", "true");
	menuOpen = 1;
}

function hideMenu() {
	if (!menuOpen) return;
	menuButton.style.opacity = null;
	menu.style.height = null;
	menu.style.borderBottomColor = null;
	menuButton.setAttribute("aria-expanded", "false");
	menuOpen = 0;
}

function toggleMenu() {
	if (menuOpen == 0) {
		showMenu();
	} else {
		hideMenu();
	}
}

function reportWindowSize() {
	if (desktopWidth.matches) {
		hideMenu();
	}
}

document.addEventListener("keydown", event => {
	if (event.key === "Escape") hideMenu();
});
