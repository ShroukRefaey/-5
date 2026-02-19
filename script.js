/* ================= NAVBAR SCROLL EFFECT ================= */

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ================= SIDE MENU ================= */

const menuIcon = document.querySelector('.menu-icon');
const sideMenu = document.querySelector('.side-menu');
const menuOverlay = document.querySelector('.menu-overlay');

menuIcon.addEventListener('click', () => {
  menuIcon.classList.toggle('active');
  sideMenu.classList.toggle('active');
  menuOverlay.classList.toggle('active');
});

menuOverlay.addEventListener('click', () => {
  menuIcon.classList.remove('active');
  sideMenu.classList.remove('active');
  menuOverlay.classList.remove('active');
});

/* ================= SIDE MENU DROPDOWN ================= */

const sideDropdowns = document.querySelectorAll('.side-menu .dropdown span');

sideDropdowns.forEach(drop => {
  drop.addEventListener('click', () => {
    drop.parentElement.classList.toggle('active');
  });
});
document.addEventListener('DOMContentLoaded', () => {

  const searchIcon = document.querySelector('.search-icon');
  const searchBar  = document.querySelector('.search-bar');
  const closeSearch = document.querySelector('.close-search');

  if (!searchIcon || !searchBar || !closeSearch) {
    console.error('Search elements not found');
    return;
  }

  // فتح السيرش
  searchIcon.addEventListener('click', () => {
    searchBar.classList.add('active');
  });

  // قفل السيرش
  closeSearch.addEventListener('click', () => {
    searchBar.classList.remove('active');
  });

  // قفل بالسكيب ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchBar.classList.remove('active');
    }
  });

});


  const tabs = document.querySelectorAll(".tab");
  const contents = document.querySelectorAll(".tab-content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {

      tabs.forEach(btn => btn.classList.remove("active"));
      tab.classList.add("active");

      contents.forEach(content => {
        content.classList.remove("active");
      });

      document.getElementById(tab.dataset.tab).classList.add("active");
    });
  });
function startCounter() {
  const counters = document.querySelectorAll(".counter");

  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    let count = 0;
    const speed = target / 100;

    const updateCount = () => {
      if (count < target) {
        count += speed;
        counter.innerText = Math.ceil(count);
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target;
      }
    };

    updateCount();
  });
}

let started = false;

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !started) {
      startCounter();
      started = true;
    }
  });
}, { threshold: 0.4 });

observer.observe(document.getElementById("impactSection"));
