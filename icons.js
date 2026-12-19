(() => {
    const icons = {
        orbit: '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-35 12 12)"/><circle cx="19" cy="6" r="1" fill="currentColor" stroke="none"/>',
        "layout-dashboard": '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="11" width="7" height="10" rx="2"/><rect x="3" y="14" width="8" height="7" rx="2"/>',
        "list-checks": '<path d="m3 5 2 2 4-4M3 12l2 2 4-4M13 6h8M13 13h8M3 19h18"/>',
        house: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z"/>',
        heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"/>',
        "calendar-days": '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 11h18M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01"/>',
        "chart-no-axes-combined": '<path d="M3 3v18h18M7 14l4-4 4 3 6-7"/><path d="M17 6h4v4"/>',
        "chart-column": '<path d="M3 3v18h18"/><rect x="7" y="10" width="3" height="7" rx="1"/><rect x="13" y="6" width="3" height="11" rx="1"/><rect x="19" y="3" width="3" height="14" rx="1"/>',
        "settings-2": '<path d="M20 7h-9M14 17H5M20 17h-2M5 7h2"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
        ellipsis: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
        bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
        activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
        droplets: '<path d="M7 16a4 4 0 0 0 8 0c0-2-4-7-4-7s-4 5-4 7zM16 5s3 3.5 3 5"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        "arrow-up-right": '<path d="M7 17 17 7M7 7h10v10"/>',
        "arrow-right": '<path d="M5 12h14M12 5l7 7-7 7"/>',
        "moon-star": '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13zM19 3v4M17 5h4"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/>',
        "house-plus": '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1zM17 8h4M19 6v4"/>',
        download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
        x: '<path d="m18 6-12 12M6 6l12 12"/>',
        "chevron-left": '<path d="m15 18-6-6 6-6"/>',
        "chevron-right": '<path d="m9 18 6-6-6-6"/>',
        check: '<path d="m5 12 4 4L19 6"/>',
        palette: '<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.7-3.1 2 2 0 0 1 1.7-3.1H18a3 3 0 0 0 3-3 9 9 0 0 0-9-8z"/><path d="M7.5 10h.01M10 7.5h.01M14 7.5h.01M16.5 10h.01"/>',
        clapperboard: '<path d="M4 4h16v16H4zM4 9h16M8 4l3 5M15 4l3 5"/>',
        "flower-2": '<path d="M12 12c-2-2-5-1-5 1s3 3 5 1c2 2 5 1 5-1s-3-3-5-1z"/><path d="M12 12c-2-2-1-5 1-5s3 3 1 5c2 2 1 5-1 5s-3-3-1-5zM12 17v4M9 21h6"/>',
        compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
        sparkles: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2zM19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2z"/>'
    };

    window.lucide = {
        createIcons() {
            document.querySelectorAll("[data-lucide]").forEach(element => {
                const name = element.getAttribute("data-lucide");
                const content = icons[name] || icons.sparkles;
                const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
                svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
                svg.setAttribute("width", "24");
                svg.setAttribute("height", "24");
                svg.setAttribute("viewBox", "0 0 24 24");
                svg.setAttribute("fill", "none");
                svg.setAttribute("stroke", "currentColor");
                svg.setAttribute("stroke-width", "1.8");
                svg.setAttribute("stroke-linecap", "round");
                svg.setAttribute("stroke-linejoin", "round");
                svg.innerHTML = content;
                element.replaceWith(svg);
            });
        }
    };
})();
