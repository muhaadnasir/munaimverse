export function Header(activePage) {
    const navItems = [
        { name: "Home", icon: "house", href: "index.html" },
        { name: "About", icon: "user-round", href: "about.html" },
        { name: "Projects", icon: "code", href: "project.html" },
        { name: "Blogs", icon: "notebook-pen", href: "blog.html" },
        { name: "Art Library", icon: "palette", href: "art-library.html" }
    ];

    return `
        <header>
            <nav class="navbar" aria-label="Primary Navigation">
                ${navItems.map(item => `
                    <a href="${item.href}"
                       class="${activePage === item.name.toLowerCase() ? 'active' : ''}"
                       aria-label="${item.name}"
                       data-tooltip="${item.name}">
                        <i data-lucide="${item.icon}"></i>
                    </a>
                `).join("")}
            </nav>
        </header>
    `;
}