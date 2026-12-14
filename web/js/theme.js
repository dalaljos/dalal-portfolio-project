const themeSwitch = document.querySelector(".themeswitch");
const page = document.documentElement;
const header = document.querySelector("header");

function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 10);
}

function headerHeight() {
    document.documentElement.style.scrollPaddingTop = header.offsetHeight + "px";
}

headerHeight();
updateHeader();

window.addEventListener("scroll", updateHeader);
window.addEventListener("resize", headerHeight);    

function setTheme(theme) {
    page.dataset.theme = theme;
    themeSwitch.setAttribute("aria-checked", String(theme === "dark"));
}

setTheme("dark");

themeSwitch.addEventListener("click", function () {
    if (page.dataset.theme === "dark") {
        setTheme("light");
    } else {
        setTheme("dark");
    }
});

if (window.anime) {
    const projects = document.querySelector(".projectsgrid");
    const observer = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
            window.anime({
                targets: ".projectsgrid > article",
                translateY: [12, 0],
                opacity: [0.65, 1],
                duration: 400,
                delay: window.anime.stagger(70),
                easing: "easeOutQuad"
            });
            observer.disconnect();
        }
    });
    if (projects) {
        observer.observe(projects);
    }
}
