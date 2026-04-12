document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('mainSearch');
    const clearBtn = document.getElementById('clearBtn');
    const locationBtn = document.getElementById('locationBtn');
    const locationText = document.getElementById('currentLocation');

    // 1. SEARCH 
    searchInput.addEventListener('input', () => {
        clearBtn.style.display = searchInput.value.trim() !== "" ? "block" : "none";
    });

    clearBtn.addEventListener('click', () => {
        searchInput.value = "";
        clearBtn.style.display = "none";
        searchInput.focus();
    });

    // 2. UNIVERSAL DROPDOWN 
    const dropdownItems = document.querySelectorAll('.dropdown-item');

    dropdownItems.forEach(item => {
        const btn = item.querySelector('button');
        const menu = item.querySelector('.dropdown-menu');

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            document.querySelectorAll('.dropdown-menu').forEach(m => {
                if (m !== menu) m.classList.remove('active');
            });
            menu.classList.toggle('active');
        });
    });

    // 3. 
    document.querySelectorAll('.dropdown-menu').forEach(menu => {
        menu.addEventListener('click', (e) => {
            const menuItem = e.target.closest('.menu-item');
            if (!menuItem) return;

            if (menu.classList.contains('location-menu')) {
                locationText.innerText = menuItem.innerText;
            }

            menu.classList.remove('active');
        });
    });

    // 4.
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown-item')) {
            document.querySelectorAll('.dropdown-menu').forEach(m => {
                m.classList.remove('active');
            });
        }
    });
});

document.querySelectorAll('.profile-links a, .profile-header').forEach(link => {
    link.addEventListener('click', (e) => {
       
        const panel = link.closest('.dropdown-menu');
        if (panel) panel.classList.remove('active');
        
        console.log("O'tish manzili:", link.href);
    });
});


// Hero Section Code


document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('shopSlider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let scrollAmount = 0;
    const cardWidth = document.querySelector('.shop-card').offsetWidth + 15;

    nextBtn.addEventListener('click', () => {
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        if (scrollAmount < maxScroll) {
            scrollAmount += cardWidth;
            slider.scrollTo({ left: scrollAmount, behavior: 'smooth' });
        }
        updateButtons();
    });

    prevBtn.addEventListener('click', () => {
        if (scrollAmount > 0) {
            scrollAmount -= cardWidth;
            slider.scrollTo({ left: scrollAmount, behavior: 'smooth' });
        }
        updateButtons();
    });

    function updateButtons() {
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        prevBtn.disabled = scrollAmount <= 0;
        nextBtn.disabled = scrollAmount >= maxScroll;
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
           
            console.log("Tanlangan filter:", filterValue);
            
        });
    });
});

// Custom Section Code

function setupSlider(sliderId, prevBtnId, nextBtnId) {
    const slider = document.getElementById(sliderId);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);

    const step = 400; 

    nextBtn.onclick = () => slider.scrollBy({ left: step, behavior: 'smooth' });
    prevBtn.onclick = () => slider.scrollBy({ left: -step, behavior: 'smooth' });
    nextBtn.onclick = () => slider.scrollBy({ left: step, behavior: 'smooth' });
    prevBtn.onclick = () => slider.scrollBy({ left: -step, behavior: 'smooth' });
    nextBtn.onclick = () => slider.scrollBy({ left: step, behavior: 'smooth' });
    prevBtn.onclick = () => slider.scrollBy({ left: -step, behavior: 'smooth' });
    nextBtn.onclick = () => slider.scrollBy({ left: step, behavior: 'smooth' });
    prevBtn.onclick = () => slider.scrollBy({ left: -step, behavior: 'smooth' });
    nextBtn.onclick = () => slider.scrollBy({ left: step, behavior: 'smooth' });
    prevBtn.onclick = () => slider.scrollBy({ left: -step, behavior: 'smooth' });
    nextBtn.onclick = () => slider.scrollBy({ left: step, behavior: 'smooth' });
    prevBtn.onclick = () => slider.scrollBy({ left: -step, behavior: 'smooth' });

    slider.onscroll = () => {
      
        prevBtn.disabled = slider.scrollLeft <= 0;
        
        const isEnd = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10;
        nextBtn.disabled = isEnd;
    };
}

// 
setupSlider('foryou-slider', 'foryou-prev', 'foryou-next');
setupSlider('fast-slider', 'fast-prev', 'fast-next');

// 

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.onscroll = function() {
  // Agar sahifa 300px dan ko'proq skroll bo'lsa, tugmani ko'rsat
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
};

//
scrollTopBtn.onclick = function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth" 
  });
};

// 

const heroSlider = document.getElementById('heroSlider');
const heroPrev = document.querySelector('.hero-prev');
const heroNext = document.querySelector('.hero-next');

if (heroSlider && heroPrev && heroNext) {
    const step = heroSlider.clientWidth;

    heroNext.onclick = () => {
        heroSlider.scrollBy({ left: step, behavior: 'smooth' });
    };

    heroPrev.onclick = () => {
        heroSlider.scrollBy({ left: -step, behavior: 'smooth' });
    };
}