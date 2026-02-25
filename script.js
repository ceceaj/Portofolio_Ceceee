/* =========================================
   1. LOGIKA MENU MOBILE & ANIMASI ICON
   ========================================= */
   const btnMobileMenu = document.getElementById('btn-mobile-menu');
   const mobileMenu = document.getElementById('mobile-menu');
   const menuIcon = btnMobileMenu.querySelector('svg');
   
   const hamburgerPath = "M4 6h16M4 12h16M4 18h16";
   const closePath = "M6 18L18 6M6 6l12 12";
   
   btnMobileMenu.addEventListener('click', () => {
       mobileMenu.classList.toggle('hidden');
       const isHidden = mobileMenu.classList.contains('hidden');
       menuIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${isHidden ? hamburgerPath : closePath}"></path>`;
   });
   
   const mobileLinks = document.querySelectorAll('.mobile-link');
   mobileLinks.forEach(link => {
       link.addEventListener('click', () => {
           mobileMenu.classList.add('hidden');
           menuIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${hamburgerPath}"></path>`;
       });
   });
   
   /* =========================================
      2. DYNAMIC NAVBAR
      ========================================= */
   const navbar = document.querySelector('nav');
   window.addEventListener('scroll', () => {
       if (window.scrollY > 50) {
           navbar.classList.add('shadow-md', 'dark:shadow-blue-900/20');
       } else {
           navbar.classList.remove('shadow-md', 'dark:shadow-blue-900/20');
       }
   });
   
   /* =========================================
      3. SCROLL SPY
      ========================================= */
   const sections = document.querySelectorAll('section');
   const navLinks = document.querySelectorAll('nav .hidden.md\\:flex a:not(#theme-toggle)'); // Kecualikan tombol tema
   
   window.addEventListener('scroll', () => {
       let current = '';
       sections.forEach(section => {
           const sectionTop = section.offsetTop;
           const sectionHeight = section.clientHeight;
           if (scrollY >= (sectionTop - sectionHeight / 3)) {
               current = section.getAttribute('id');
           }
       });
   
       navLinks.forEach(link => {
           // Reset class
           link.classList.remove('text-blue-600', 'dark:text-blue-400', 'font-bold');
           link.classList.add('text-slate-600', 'dark:text-slate-300');
           
           // Highlight active
           if (link.getAttribute('href').includes(current) && current !== '') {
               link.classList.remove('text-slate-600', 'dark:text-slate-300');
               link.classList.add('text-blue-600', 'dark:text-blue-400', 'font-bold');
           }
       });
   });
   
   /* =========================================
      4. SCROLL REVEAL
      ========================================= */
   const fadeElements = document.querySelectorAll('.animate-fade-in-up, .animate-fade-in');
   fadeElements.forEach(el => {
       el.style.opacity = '0';
       el.dataset.animate = el.classList.contains('animate-fade-in-up') ? 'animate-fade-in-up' : 'animate-fade-in';
       el.classList.remove('animate-fade-in-up', 'animate-fade-in');
   });
   
   const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
   const observer = new IntersectionObserver((entries, observer) => {
       entries.forEach(entry => {
           if (entry.isIntersecting) {
               const el = entry.target;
               el.classList.add(el.dataset.animate);
               observer.unobserve(el);
           }
       });
   }, observerOptions);
   
   fadeElements.forEach(el => observer.observe(el));
   
   /* =========================================
   5. DARK / LIGHT MODE TOGGLE
   ========================================= */
const themeToggleBtn = document.getElementById('theme-toggle');
const darkIcon = document.getElementById('theme-toggle-dark-icon');
const lightIcon = document.getElementById('theme-toggle-light-icon');

// KUNCI DEFAULT KE DARK MODE
if (localStorage.getItem('color-theme') === 'light') {
    document.documentElement.classList.remove('dark');
    darkIcon.classList.remove('hidden');
} else {
    // Kalau baru pertama kali buka, paksa jadi Dark Mode!
    document.documentElement.classList.add('dark');
    lightIcon.classList.remove('hidden');
}

themeToggleBtn.addEventListener('click', function() {
    darkIcon.classList.toggle('hidden');
    lightIcon.classList.toggle('hidden');

    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('color-theme', 'light');
    } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('color-theme', 'dark');
    }
});