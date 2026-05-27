/* ============================================================
   ELYU - La Union Tourism Website
   JavaScript v3: Modal Scroll, Dynamic Ratings, Review Sync,
   Booking Toast, EmailJS Integration, LocalStorage Reviews
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ============================================================
       HELPERS
    ============================================================ */
    const $ = id => document.getElementById(id);

    /* ============================================================
       LOCALSTORE HELPERS
    ============================================================ */
    function getReviews() {
        try { return JSON.parse(localStorage.getItem('elyu_reviews') || '[]'); } catch { return []; }
    }

    function saveReviews(arr) {
        localStorage.setItem('elyu_reviews', JSON.stringify(arr));
    }

    /* ============================================================
       RATING ENGINE — average per staycation
    ============================================================ */
    const STAY_KEYS = ['The Circle Hostel', 'Aureo Resort', 'San Juan Surf Resort', 'Thunderbird Resort'];

    function getAverageRating(staycationName) {
        const reviews = getReviews();
        const relevant = reviews.filter(r => r.stay === staycationName && r.rating);
        if (relevant.length === 0) return null;
        const avg = relevant.reduce((sum, r) => sum + Number(r.rating), 0) / relevant.length;
        return { avg: Math.round(avg * 10) / 10, count: relevant.length };
    }

    function renderStars(avg) {
        const full = Math.floor(avg);
        const half = avg - full >= 0.5;
        const empty = 5 - full - (half ? 1 : 0);
        return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
    }

    /* ============================================================
       DATA
    ============================================================ */
    const INFO_DATA = {

        /* ---- BEACHES ---- */
        beaches: [
            {
                title: 'San Juan Beach',
                category: 'Beach Destination',
                location: '📍 San Juan, La Union',
                mapUrl: 'https://www.google.com/maps/search/San+Juan+Beach+La+Union+Philippines',
                images: ["img/La Union 2024.jpg", "img/surf1.jpg", "img/surf2.jpg"],
                desc: 'San Juan is the undisputed surfing capital of Northern Philippines. With consistent swells hitting the shore year-round, it attracts beginners and veteran surfers alike. The vibe here is laid-back and bohemian, with surf shacks, reggae music, and ocean sunsets that never get old.',
                facts: ['Best surf months: Oct–Feb', 'Consistent 3–6 ft waves', 'Beginner-friendly breaks', 'Annual surf competitions', 'Night market every weekend'],
                rating: 5
            },
            {
                title: 'Bauang Beach',
                category: 'Beach Destination',
                location: '📍 Bauang, La Union',
                mapUrl: 'https://www.google.com/maps/search/Bauang+Beach+La+Union+Philippines',
                images: ["img/download (5).jpg", "img/download (4).jpg", "img/calm.jpg"],
                desc: 'Bauang offers calm, family-friendly waters perfect for swimming and relaxed beach days. Lined with resorts and beach clubs, it\'s ideal for day trips or weekend staycations from Manila. The sunset here is absolutely breathtaking.',
                facts: ['Calm swimming waters', 'Multiple beach resorts', '5 hrs drive from Manila', 'Beachfront dining', 'Ideal for families'],
                rating: 4
            },
            {
                title: 'Darigayos Cove',
                category: 'Hidden Gem',
                location: '📍 Luna, La Union',
                mapUrl: 'https://www.google.com/maps/search/Darigayos+Cove+Luna+La+Union+Philippines',
                images: ["img/Pebble Beach Elyu.jpg", 'img/stone.jpg', 'img/stones.jpg'],
                desc: 'Darigayos Cove is a secluded paradise tucked away in Luna. The dramatic rock formations and crystal-clear emerald waters make it feel like a hidden world. It\'s perfect for snorkeling, cliff jumping, and exploring sea caves.',
                facts: ['Crystal-clear waters', 'Rock formation snorkeling', 'Sea cave exploration', 'Less crowded', 'Cliff jumping spots'],
                rating: 5
            },
            {
                title: 'Pebble Beach',
                category: 'Unique Beach',
                location: '📍 Santo Tomas, La Union',
                mapUrl: 'https://www.google.com/maps/search/Pebble+Beach+Santo+Tomas+La+Union+Philippines',
                images: ["img/download (2).jpg", 'img/gg.jpg', 'img/ggs.jpg'],
                desc: 'Unlike the typical sandy shores, Pebble Beach is covered with smooth, polished stones shaped by years of ocean waves. It\'s a truly unique experience — the sound of waves rolling over pebbles is incredibly soothing and meditative.',
                facts: ['Unique pebble shoreline', 'Ideal for photography', 'Calming wave sounds', 'Great for reflection walks', 'Accessible by vehicle'],
                rating: 4
            },
            {
                title: 'Luna Beach',
                category: 'Peaceful Retreat',
                location: '📍 Luna, La Union',
                mapUrl: 'https://www.google.com/maps/search/Luna+Beach+La+Union+Philippines',
                images: ['img/luna.jpg', 'img/lunas.jpg', 'img/lunase.jpg'],
                desc: 'Luna Beach is the serene escape you never knew you needed. Far from the bustling tourist crowds, it\'s the perfect spot for morning walks, yoga sessions by the water, or simply watching the world slow down.',
                facts: ['Quiet & uncrowded', 'Perfect for sunrise walks', 'Near Darigayos Cove', 'Great beach camping', 'Local fishermen vibes'],
                rating: 4
            }
        ],

        /* ---- FOOD ---- */
        food: [
            {
                title: 'Baluarte',
                category: 'Local Cuisine',
                location: '📍 Various spots, La Union',
                image: 'img/food.jpg',
                desc: 'Baluarte is a beloved La Union specialty — grilled meat marinated in a unique blend of native spices, citrus, and fermented ingredients. It\'s smoky, tangy, and absolutely addictive, best enjoyed with steaming white rice.',
                facts: ['Pork or chicken variants', 'Slow-grilled to perfection', 'Best paired with sinanglaw', 'Available in wet markets', 'Ilocano heritage dish'],
                rating: 5,
                restaurants: [
                    { name: 'Sinanglawan ni Lola', desc: 'Famous for traditional Ilocano grills and authentic baluarte cooked over live charcoal.', address: '📍 Quezon Ave., San Fernando City, La Union' },
                    { name: 'Kusina ni Manang', desc: 'A homestyle restaurant beloved by locals for its market-fresh baluarte marinated overnight.', address: '📍 Brgy. Catbangen, San Fernando, La Union' },
                    { name: 'The Grill House La Union', desc: 'Open-air barbecue spot serving various Ilocano grills including their signature baluarte platter.', address: '📍 National Highway, San Juan, La Union' }
                ]
            },
            {
                title: 'Pindang',
                category: 'Local Cuisine',
                location: '📍 San Fernando City, La Union',
                image: 'img/pindand f.jpg',
                desc: 'Pindang is salted and dried fish — a staple of the Ilocano breakfast table. Pan-fried to golden crispness and paired with garlic rice and tomatoes, it\'s the ultimate comfort food that locals and tourists crave.',
                facts: ['Classic Ilocano breakfast', 'Various fish varieties', 'Best with garlic sinangag', 'Sold in tiangge markets', 'Sun-dried traditional method'],
                rating: 4,
                restaurants: [
                    { name: 'Amianan Breakfast Turo-Turo', desc: 'Canteen-style eatery that serves an authentic silog breakfast with fresh-from-market pindang daily.', address: '📍 Public Market Area, San Fernando City, La Union' },
                    { name: 'Lola Nena\'s Tapsilog House', desc: 'A tiny but iconic spot run by a third-generation Ilocano family; their pindang is sun-dried in-house.', address: '📍 Quezon St., Bauang, La Union' }
                ]
            },
            {
                title: 'Basi Wine',
                category: 'Traditional Drink',
                location: '📍 San Fernando City, La Union',
                image: 'img/base wine.jpg',
                desc: 'Basi is an ancient fermented sugarcane wine that dates back to pre-colonial times. It has a unique sweet-sour taste with earthy undertones. The famous Basi Revolt of 1807 was sparked when Spanish colonizers monopolized its production.',
                facts: ['Pre-colonial origin', 'Sugarcane fermented', 'Symbol of Ilocano identity', 'Sparked the Basi Revolt', 'Available in souvenir shops'],
                rating: 5,
                restaurants: [
                    { name: 'Bodega de Basi', desc: 'A heritage wine house offering tastings and bottles of traditionally brewed basi alongside Ilocano dishes.', address: '📍 Cabuloan, San Fernando, La Union' },
                    { name: 'La Union Heritage Resto-Bar', desc: 'Craft cocktails and traditional basi served with a side of local history and live folk music.', address: '📍 Quezon Ave., San Fernando City, La Union' }
                ]
            },
            {
                title: 'Inasin',
                category: 'Local Cuisine',
                location: '📍 Coastal towns, La Union',
                image: 'img/inasin.jpg',
                desc: 'Inasin is fresh fish rubbed generously with coarse rock salt and grilled over open charcoal flames. The simple preparation lets the natural sweetness of fresh-catch La Union fish shine through. It\'s beach food at its purest.',
                facts: ['Fresh local catch', 'Rock salt seasoning only', 'Charcoal-grilled', 'Best eaten beachside', 'Often caught same day'],
                rating: 4,
                restaurants: [
                    { name: 'Seaside Grill & Seafood', desc: 'Beachfront restaurant where you pick your fish from a live display tank and watch it grilled to order.', address: '📍 Urbiztondo Beach, San Juan, La Union' },
                    { name: 'Dalampasigan Seafood House', desc: 'Famous for their inasin platter with four varieties of fresh catch, served with native vinegar dips.', address: '📍 Brgy. Ili Norte, Bauang, La Union' },
                    { name: 'Bangkero\'s Fish Grill', desc: 'Run by local fishermen families; the catch is harvested daily and served grilled on bamboo plates.', address: '📍 Darigayos, Luna, La Union' }
                ]
            }
        ],

        /* ---- STAYCATIONS ---- */
        stays: [
            {
                title: 'The Circle Hostel',
                category: 'Surf Hostel',
                location: '📍 San Juan, La Union',
                scheduleUrl: 'scheduling.html',
                reviewUrl: 'reviews.html',
                image: 'img/circle.jpg',
                desc: 'The Circle Hostel is where surf culture meets community living. Located right on the beachfront in San Juan, it offers surf lessons, board rentals, and a vibrant hostel atmosphere that attracts young travelers from all over. The rooftop social area is legendary.',
                facts: ['Beachfront location', 'Surf lesson packages', 'Board & gear rental', 'Social rooftop deck', 'Budget-friendly dorms'],
                rating: 5
            },
            {
                title: 'Aureo Resort',
                category: 'Luxury Resort',
                location: '📍 San Fernando City, La Union',
                scheduleUrl: 'scheduling.html',
                reviewUrl: 'reviews.html',
                image: 'img/aureo.jpg',
                desc: 'Aureo is the premium beach resort experience in La Union. With infinity pools overlooking the ocean, spa services, fine dining, and spacious rooms, it\'s the go-to destination for couples and families who want to indulge.',
                facts: ['Infinity pool', 'Full-service spa', 'Fine dining restaurant', 'Ocean-view rooms', 'Wedding venue'],
                rating: 5
            },
            {
                title: 'San Juan Surf Resort',
                category: 'Surf Resort',
                location: '📍 San Juan, La Union',
                scheduleUrl: 'scheduling.html',
                reviewUrl: 'reviews.html',
                image: 'img/san juan.jpg',
                desc: 'Built for surfers, by surfers — San Juan Surf Resort combines comfortable accommodations with world-class wave access. Daily surf reports, certified instructors, and equipment rental make it the ultimate hub.',
                facts: ['Steps from the break', 'Certified surf instructors', 'Daily surf forecasts', 'Longboard & shortboard rental', 'Video surf analysis'],
                rating: 4
            },
            {
                title: 'Thunderbird Resort',
                category: 'Premium Resort',
                location: '📍 Poro Point, San Fernando',
                scheduleUrl: 'scheduling.html',
                reviewUrl: 'reviews.html',
                image: 'img/thunderbird.jpg',
                desc: 'Thunderbird is a full-scale resort destination featuring a casino, 18-hole golf course, multiple dining venues, and stunning ocean views. It\'s the most complete resort experience in La Union.',
                facts: ['Casino & gaming', '18-hole golf course', 'Multiple restaurants', 'Conference facilities', 'Helipad access'],
                rating: 4
            }
        ],

        /* ---- CAFES ---- */
        cafes: [
            {
                title: 'El Union Coffee',
                category: 'Specialty Cafe',
                location: '📍 San Juan, La Union',
                mapUrl: 'https://www.google.com/maps/search/El+Union+Coffee+San+Juan+La+Union+Philippines',
                image: 'img/El Union Coffee.jpg',
                desc: 'El Union is arguably the cafe that put La Union on the specialty coffee map. Famous for its dirty horchata — a blend of cold brew and rice milk — and its cool, artsy atmosphere, it draws coffee pilgrims from Manila and beyond.',
                facts: ['Famous dirty horchata', 'Single-origin pour overs', 'Surf culture aesthetic', 'Alfresco & indoor seating', 'Coffee & merch shop'],
                rating: 5
            },
            {
                title: 'Little Yellow House',
                category: 'Dessert Cafe',
                location: '📍 San Juan, La Union',
                mapUrl: 'https://www.google.com/maps/search/Little+Yellow+House+San+Juan+La+Union+Philippines',
                image: 'img/yellow.jpg',
                desc: 'Little Yellow House is a charming dessert cafe that became an Instagram sensation. Their unique creations — from ube lattes to buko pandan waffles — are as beautiful as they are delicious.',
                facts: ['Instagram-famous spot', 'Creative dessert drinks', 'Ube & local flavor specials', 'Fairy-light ambiance', 'Cute outdoor seating'],
                rating: 4
            },
            {
                title: 'Great Northwest',
                category: 'View Cafe',
                location: '📍 San Juan, La Union',
                mapUrl: 'https://www.google.com/maps/search/Great+Northwest+Cafe+San+Juan+La+Union+Philippines',
                image: 'img/great.jpg',
                desc: 'Great Northwest offers what might be the most spectacular sunset view in all of La Union. Perched with an unobstructed view of the South China Sea, it\'s the perfect place to end your day.',
                facts: ['Unobstructed sea views', 'Prime sunset seating', 'Craft beers & cocktails', 'Weekend live music', 'Full food menu'],
                rating: 5
            },
            {
                title: 'Surftown Cafe',
                category: 'All-Day Cafe',
                location: '📍 San Juan, La Union',
                mapUrl: 'https://www.google.com/maps/search/Surftown+Cafe+San+Juan+La+Union+Philippines',
                image: 'img/surf cafe.jpg',
                desc: 'Surftown Cafe is the surfer\'s morning ritual spot. Open from early dawn, it serves hearty breakfast burritos, cold brew, and fresh açai bowls to fuel your session in the water.',
                facts: ['Open from 6AM', 'Post-surf breakfast spot', 'Açai bowls & burritos', 'Cold brew on tap', 'Surf community hangout'],
                rating: 4
            }
        ]
    };

    /* ============================================================
       1. HAMBURGER / MOBILE SIDEBAR
    ============================================================ */
    const hamburgerBtn = $('hamburgerBtn');
    const sidebarEl = $('sidebar');
    const overlayEl = $('sidebarOverlay');

    function openMobileSidebar() {
        sidebarEl.classList.add('mobile-open');
        overlayEl.classList.add('active');
        hamburgerBtn.classList.add('open');
        hamburgerBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileSidebar() {
        sidebarEl.classList.remove('mobile-open');
        overlayEl.classList.remove('active');
        hamburgerBtn.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    hamburgerBtn.addEventListener('click', function () {
        sidebarEl.classList.contains('mobile-open') ? closeMobileSidebar() : openMobileSidebar();
    });

    overlayEl.addEventListener('click', closeMobileSidebar);

    document.querySelectorAll('.sidebar nav a').forEach(link => {
        link.addEventListener('click', function () {
            if (window.innerWidth <= 900) closeMobileSidebar();
        });
    });

    /* ============================================================
       2. SIDEBAR COLLAPSE (desktop)
    ============================================================ */
    const mainEl = $('main');
    const toggleBtn = $('sidebarToggle');
    const toggleIcon = $('toggleIcon');
    const toggleLabel = $('toggleLabel');
    let isCollapsed = false;

    if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
            isCollapsed = !isCollapsed;
            sidebarEl.classList.toggle('collapsed', isCollapsed);
            mainEl.classList.toggle('shifted', isCollapsed);
            toggleIcon.textContent = isCollapsed ? '▶' : '◀';
            toggleLabel.textContent = isCollapsed ? 'Expand' : 'Collapse';
        });
    }

    /* ============================================================
       3. DARK MODE
    ============================================================ */
    const darkToggleBtn = document.querySelector('.dark-toggle-btn');

    function toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);
        if (darkToggleBtn) {
            const iconSpan = darkToggleBtn.querySelector('.nav-icon');
            const labelSpan = darkToggleBtn.querySelector('.btn-label');
            if (isDarkMode) {
                if (iconSpan) iconSpan.textContent = '☀️';
                if (labelSpan) labelSpan.textContent = 'Light Mode';
            } else {
                if (iconSpan) iconSpan.textContent = '🌙';
                if (labelSpan) labelSpan.textContent = 'Dark Mode';
            }
        }
    }

    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true') {
        document.body.classList.add('dark-mode');
        if (darkToggleBtn) {
            const iconSpan = darkToggleBtn.querySelector('.nav-icon');
            const labelSpan = darkToggleBtn.querySelector('.btn-label');
            if (iconSpan) iconSpan.textContent = '☀️';
            if (labelSpan) labelSpan.textContent = 'Light Mode';
        }
    }

    if (darkToggleBtn) darkToggleBtn.addEventListener('click', toggleDarkMode);

    /* ============================================================
       4. SMOOTH NAV & ACTIVE HIGHLIGHT
    ============================================================ */
    const navLinks = document.querySelectorAll('.sidebar nav a');
    const sections = document.querySelectorAll('section');

    function setActiveLink(id) {
        navLinks.forEach(link => {
            const href = link.getAttribute('href').substring(1);
            if (href === id) {
                link.style.background = 'var(--sunset-orange)';
                link.style.color = 'white';
                link.style.transform = 'translateX(8px)';
            } else {
                link.style.background = 'rgba(255,255,255,0.06)';
                link.style.color = 'var(--ocean-mist)';
                link.style.transform = 'translateX(0)';
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveLink(targetId);
        });
    });

    window.addEventListener('scroll', function () {
        let current = '';
        const scrollPos = window.scrollY + 200;
        sections.forEach(sec => {
            if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.clientHeight)
                current = sec.getAttribute('id');
        });
        if (current) setActiveLink(current);
    });

    setTimeout(() => window.dispatchEvent(new Event('scroll')), 100);

    /* ============================================================
       5. INFO MODAL — with scroll wheel support
    ============================================================ */
    const modal = $('infoModal');
    const modalPanel = $('modalPanel');
    const modalCarousel = $('modalCarousel');
    const carouselTrack = $('carouselTrack');
    const carouselPrev = $('carouselPrev');
    const carouselNext = $('carouselNext');
    const carouselIndicators = $('carouselIndicators');
    const modalBanner = $('modalBanner');
    const modalCategory = $('modalCategory');
    const modalTitle = $('modalTitle');
    const modalLocation = $('modalLocation');
    const modalDesc = $('modalDesc');
    const modalRestaurants = $('modalRestaurants');
    const modalFacts = $('modalFacts');
    const modalRating = $('modalRating');
    const modalActions = $('modalActions');
    const modalClose = $('modalClose');

    let currentSlide = 0;
    let slideTotal = 0;

    /* ---- Scroll wheel inside modal ---- */
    if (modalPanel) {
        // Mouse wheel / trackpad
        modalPanel.addEventListener('wheel', function (e) {
            e.stopPropagation(); // don't bubble to body
            // Let the panel scroll naturally; just prevent body scroll
        }, { passive: true });

        // Prevent background scroll while modal is open
        modal.addEventListener('wheel', function (e) {
            if (e.target === modal) e.preventDefault(); // clicking overlay area — no scroll
        }, { passive: false });

        // Touch support
        let touchStartY = 0;
        modalPanel.addEventListener('touchstart', function (e) {
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        modalPanel.addEventListener('touchmove', function (e) {
            e.stopPropagation();
        }, { passive: true });
    }

    /* --- Carousel helpers --- */
    function goToSlide(index) {
        currentSlide = Math.max(0, Math.min(index, slideTotal - 1));
        carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        document.querySelectorAll('.carousel-dot-sm').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    carouselPrev.addEventListener('click', function (e) {
        e.stopPropagation();
        goToSlide(currentSlide > 0 ? currentSlide - 1 : slideTotal - 1);
    });

    carouselNext.addEventListener('click', function (e) {
        e.stopPropagation();
        goToSlide(currentSlide < slideTotal - 1 ? currentSlide + 1 : 0);
    });

    /* --- Build carousel slides --- */
    function buildCarousel(images) {
        carouselTrack.innerHTML = '';
        carouselIndicators.innerHTML = '';
        slideTotal = images.length;
        currentSlide = 0;

        images.forEach((src, i) => {
            const slide = document.createElement('div');
            slide.className = 'carousel-slide';
            slide.style.backgroundImage = `url('${src}')`;
            carouselTrack.appendChild(slide);

            const dot = document.createElement('button');
            dot.className = 'carousel-dot-sm' + (i === 0 ? ' active' : '');
            dot.setAttribute('aria-label', `Slide ${i + 1}`);
            dot.addEventListener('click', e => { e.stopPropagation(); goToSlide(i); });
            carouselIndicators.appendChild(dot);
        });

        carouselTrack.style.transform = 'translateX(0)';
        modalCarousel.classList.add('active');
        modalBanner.classList.remove('active');
    }

    /* --- Build single banner --- */
    function buildBanner(imgUrl) {
        modalBanner.style.backgroundImage = `url('${imgUrl}')`;
        modalBanner.style.height = '260px';
        modalBanner.style.width = '100%';
        modalBanner.style.backgroundSize = 'cover';
        modalBanner.style.backgroundPosition = 'center';
        modalBanner.classList.add('active');
        modalCarousel.classList.remove('active');
    }

    /* --- Build restaurant cards (food) --- */
    function buildRestaurants(restaurants) {
        if (!restaurants || restaurants.length === 0) {
            modalRestaurants.innerHTML = '';
            return;
        }

        const cardsHTML = restaurants.map(r => `
            <div class="restaurant-card">
                <div class="restaurant-name">🍽️ ${r.name}</div>
                <div class="restaurant-desc">${r.desc}</div>
                <div class="restaurant-addr">${r.address}</div>
            </div>
        `).join('');

        modalRestaurants.innerHTML = `
            <div class="restaurants-label">🏪 Where to Find It</div>
            <div class="restaurant-cards">${cardsHTML}</div>
        `;
    }

    /* --- Build dynamic rating display for staycations --- */
    function buildRating(type, data) {
        if (type === 'stays') {
            const ratingData = getAverageRating(data.title);
            if (ratingData) {
                const starsHtml = renderStars(ratingData.avg);
                modalRating.innerHTML = `
                    <span class="stars dynamic-stars">${starsHtml}</span>
                    <strong>${ratingData.avg}</strong> / 5.0
                    &nbsp;·&nbsp;
                    <span class="review-count">${ratingData.count} review${ratingData.count !== 1 ? 's' : ''}</span>
                `;
            } else {
                const stars = '★'.repeat(data.rating) + '☆'.repeat(5 - data.rating);
                modalRating.innerHTML = `<span class="stars">${stars}</span> ${data.rating}.0 / 5.0 &nbsp;·&nbsp; Highly Recommended`;
            }
        } else {
            const stars = '★'.repeat(data.rating) + '☆'.repeat(5 - data.rating);
            modalRating.innerHTML = `<span class="stars">${stars}</span> ${data.rating}.0 / 5.0 &nbsp;·&nbsp; Highly Recommended`;
        }
    }

    /* --- Build action buttons --- */
    function buildActions(type, data) {
        modalActions.innerHTML = '';

        if ((type === 'beaches' || type === 'cafes') && data.mapUrl) {
            const btn = document.createElement('a');
            btn.href = data.mapUrl;
            btn.target = '_blank';
            btn.rel = 'noopener noreferrer';
            btn.className = 'btn-ocean';
            btn.innerHTML = '🗺️ View Location';
            modalActions.appendChild(btn);
        }

        if (type === 'stays') {
            if (data.scheduleUrl) {
                const schedBtn = document.createElement('button');
                schedBtn.className = 'btn-small';
                schedBtn.innerHTML = '📅 Schedule Now';
                schedBtn.addEventListener('click', function () {
                    // Pass staycation name to scheduling page via sessionStorage
                    sessionStorage.setItem('preselect_stay', data.title);
                    window.open(data.scheduleUrl, '_blank');
                });
                modalActions.appendChild(schedBtn);
            }

            if (data.reviewUrl) {
                const revBtn = document.createElement('button');
                revBtn.className = 'btn-ocean';
                revBtn.innerHTML = '⭐ Leave a Review';
                revBtn.addEventListener('click', function () {
                    sessionStorage.setItem('preselect_stay', data.title);
                    window.open(data.reviewUrl, '_blank');
                });
                modalActions.appendChild(revBtn);
            }
        }
    }

    /* --- Open modal --- */
    function openModal(type, index) {
        const data = INFO_DATA[type][index];
        if (!data) return;

        // Reset scroll
        if (modalPanel) modalPanel.scrollTop = 0;

        // Image area
        if (type === 'beaches' && data.images && data.images.length > 0) {
            buildCarousel(data.images);
        } else {
            buildBanner(data.image);
        }

        modalCategory.textContent = data.category;
        modalTitle.textContent = data.title;
        modalLocation.textContent = data.location;
        modalDesc.textContent = data.desc;

        buildRestaurants(data.restaurants || null);

        modalFacts.innerHTML = (data.facts || [])
            .map(f => `<span class="fact-tag">${f}</span>`)
            .join('');

        buildRating(type, data);
        buildActions(type, data);

        // Show modal with animation
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Close animation cleanup
        modalPanel.style.animation = 'none';
        requestAnimationFrame(() => {
            modalPanel.style.animation = '';
        });
    }

    /* --- Close modal with animation --- */
    function closeModal() {
        modalPanel.classList.add('closing');
        setTimeout(() => {
            modal.classList.remove('active');
            modalPanel.classList.remove('closing');
            document.body.style.overflow = '';
        }, 280);
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

    /* --- Wire up beach slides --- */
    document.querySelectorAll('.slides li').forEach(li => {
        li.addEventListener('click', function () {
            openModal(this.dataset.info, parseInt(this.dataset.index));
        });
    });

    /* --- Wire up gallery cards --- */
    document.querySelectorAll('.gallery-card').forEach(card => {
        card.addEventListener('click', function () {
            openModal(this.dataset.info, parseInt(this.dataset.index));
        });
    });

    /* ============================================================
       6. LISTEN FOR REVIEWS SYNCED FROM reviews.html
          (BroadcastChannel or storage event)
    ============================================================ */
    window.addEventListener('storage', function (e) {
        if (e.key === 'elyu_reviews') {
            // Reviews updated in another tab — ratings will auto-update next modal open
            console.log('Reviews updated from another tab');
        }
    });

    /* ============================================================
       7. BOOKING TOAST (triggered from scheduling.html via sessionStorage)
    ============================================================ */
    const pendingToast = sessionStorage.getItem('booking_toast');
    if (pendingToast) {
        sessionStorage.removeItem('booking_toast');
        try {
            const toastData = JSON.parse(pendingToast);
            showBookingToast(toastData);
        } catch (e) { /* ignore */ }
    }

    function showBookingToast(data) {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = 'booking-toast';
        toast.innerHTML = `
            <div class="booking-toast-icon">✅</div>
            <div class="booking-toast-content">
                <div class="booking-toast-title">Booking Confirmed!</div>
                <div class="booking-toast-stay">${escapeHtml(data.stay || '')}</div>
                <div class="booking-toast-date">${escapeHtml(data.date || '')} ${data.time ? '· ' + escapeHtml(data.time) : ''}</div>
            </div>
            <button class="booking-toast-close" aria-label="Close">✕</button>
        `;

        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                toast.classList.add('show');
            });
        });

        const closeBtn = toast.querySelector('.booking-toast-close');
        closeBtn.addEventListener('click', () => dismissToast(toast));

        setTimeout(() => dismissToast(toast), 6000);
    }

    function dismissToast(toast) {
        toast.classList.remove('show');
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 500);
    }

    function escapeHtml(str) {
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

}); // end DOMContentLoaded
/* ============================================================
   BOOKING TOAST CSS (injected at runtime so it always loads)
============================================================ */
(function injectToastStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* ---- Booking Toast ---- */
        .booking-toast {
            position: fixed;
            bottom: 28px;
            right: 28px;
            background: white;
            border-radius: 20px;
            padding: 16px 20px;
            display: flex;
            align-items: flex-start;
            gap: 14px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.22);
            z-index: 99999;
            max-width: 360px;
            border-left: 5px solid #27ae60;
            transform: translateY(100px);
            opacity: 0;
            transition: transform 0.45s cubic-bezier(0.2,0.9,0.4,1.1), opacity 0.35s ease;
            pointer-events: auto;
        }
        body.dark-mode .booking-toast {
            background: #1a2e44;
            color: #e8f4f8;
        }
        .booking-toast.show {
            transform: translateY(0);
            opacity: 1;
        }
        .booking-toast.hide {
            transform: translateY(100px);
            opacity: 0;
        }
        .booking-toast-icon {
            font-size: 1.8rem;
            flex-shrink: 0;
        }
        .booking-toast-title {
            font-family: 'Montserrat', sans-serif;
            font-weight: 800;
            font-size: 0.9rem;
            color: #27ae60;
            margin-bottom: 2px;
        }
        .booking-toast-stay {
            font-weight: 700;
            font-size: 0.88rem;
            color: #1E2A2E;
            margin-bottom: 2px;
        }
        body.dark-mode .booking-toast-stay { color: #e8f4f8; }
        .booking-toast-date {
            font-size: 0.78rem;
            color: #5A6B6F;
        }
        body.dark-mode .booking-toast-date { color: #8aabb8; }
        .booking-toast-close {
            position: absolute;
            top: 10px;
            right: 12px;
            background: none;
            border: none;
            cursor: pointer;
            font-size: 0.85rem;
            color: #aaa;
            padding: 2px 6px;
        }
        .booking-toast-close:hover { color: #FF6B35; }

        /* ---- Modal close animation ---- */
        .modal-panel.closing {
            animation: modalSlideDown 0.28s cubic-bezier(0.4,0,1,1) forwards;
        }
        @keyframes modalSlideDown {
            to { transform: scale(0.88) translateY(40px); opacity: 0; }
        }

        /* ---- Modal scroll styling ---- */
        .modal-panel {
            scrollbar-width: thin;
            scrollbar-color: #F4A261 transparent;
        }
        .modal-panel::-webkit-scrollbar {
            width: 5px;
        }
        .modal-panel::-webkit-scrollbar-thumb {
            background: #F4A261;
            border-radius: 4px;
        }
        .modal-panel::-webkit-scrollbar-track {
            background: transparent;
        }

        /* ---- Dynamic rating display ---- */
        .dynamic-stars { color: #E9C46A; font-size: 1.15rem; }
        .review-count { font-size: 0.8rem; color: #5A6B6F; }
        body.dark-mode .review-count { color: #8aabb8; }
    `;
    document.head.appendChild(style);
})();