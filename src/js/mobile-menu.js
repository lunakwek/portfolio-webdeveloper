function Mobilemenu() {
    const menuBtn = document.getElementById("menu-btn")
    const menu = document.getElementById("mobile-menu")
    if (menuBtn && menu) {
        menuBtn.addEventListener("click", function () {
            this.classList.toggle("close");
            menu.classList.toggle("hidden");
        });
    }
}

Mobilemenu();