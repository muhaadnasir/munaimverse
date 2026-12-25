const currentPage = location.pathname.split("/").pop().replace(".html", "");
const pageMap = {
    "/":"home",
    "index": "home",
    "about": "about",
    "projects": "projects",
    "blogs": "blogs",
    "art-library": "art-library"
};

document.querySelectorAll(".navbar a").forEach(link => {
    if (link.dataset.page === pageMap[currentPage]) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

lucide.createIcons();