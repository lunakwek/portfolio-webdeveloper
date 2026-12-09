document.getElementById("navbar").innerHTML = `
 <body class="flex min-h-screen flex-col">
    <header class="sticky top-0 z-50 h-20 w-full overflow-hidden bg-white">
        <div class="flex h-full w-full items-center justify-between px-6 sm:px-8 lg:px-10">
            <a href="index.php" class="inline-flex shrink-0 items-center font-bold text-gray-900">
                <img src="img/logo_lk.web.png" alt="Lk.web Web Developer" class="h-32 w-auto object-contain">
            </a>


            <nav class="hidden md:flex md:items-center md:gap-8">
                <a href="#" class="relative py-1 text-xl font-medium group">
                    Portfolio
                    <span
                        class="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
                </a>
                <a href="#" class="relative py-1 text-xl font-medium group">
                    About
                    <span
                        class="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
                </a>
                <a href="contact.php" class="relative  py-1 text-xl font-medium group">
                    Contact
                    <span
                        class="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
                </a>
            </nav>


            <button id="menu-btn" type="button" aria-label="Toggle menu" aria-expanded="false"
                class="inline-flex items-center justify-center rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden dark:text-gray-300 dark:hover:bg-gray-800">
                <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
        </div>

        <div id="mobile-menu" class="hidden border-t border-gray-200 bg-white px-4 py-4 md:hidden">
            <nav class="flex flex-col space-y-3">
                <a href="index.php" class="relative pb-1 text-xl font-medium group">
                    Home
                    <span
                        class="absolute bottom-0 left-0 w-3xs h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
                </a>
                <a href="#" class="relative pb-1 text-xl font-medium group">
                    Portfolio
                    <span
                        class="absolute bottom-0 left-0 w-3xs h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
                </a>
                <a href="#" class="relative pb-1 text-xl font-medium group">
                    About
                    <span
                        class="absolute bottom-0 left-0 w-3xs h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
                </a>
                <a href="contact.php" class="relative pb-1 text-xl font-medium group">
                    Contact
                    <span
                        class="absolute bottom-0 left-0 w-3xs h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
                </a>
            </nav>
        </div>
    </header>
</body>
`;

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