const rawSegment = window.location.pathname.split("/").pop() || "index";
const currentPage = rawSegment.replace(/\.html$/, "");

const pageMap = {
    index: "home",
    about: "about",
    projects: "projects",
    blogs: "blogs",
    "art-library": "art-library",
};

const activePage = pageMap[currentPage];

document.querySelectorAll(".navbar a").forEach((link) => {
    const isActive = link.dataset.page === activePage;
    link.classList.toggle("active", isActive);
    if (isActive) {
        link.setAttribute("aria-current", "page");
    } else {
        link.removeAttribute("aria-current");
    }
});

if (window.lucide) {
    lucide.createIcons();
}
