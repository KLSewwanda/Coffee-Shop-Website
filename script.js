// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== HERO SLIDER ====================
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));

    slides[index].classList.add('active');
    indicators[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

// Auto-advance slides every 5 seconds
setInterval(nextSlide, 5000);

// Indicator click handlers
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => goToSlide(index));
});

// ==================== MENU DATA & FILTERING ====================
const menuItems = [
    {
        id: 1,
        name: 'Espresso',
        category: 'hot',
        price: '$3.50',
        description: 'Rich and bold, our signature espresso',
        image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&h=600&fit=crop'
    },
    {
        id: 2,
        name: 'Cappuccino',
        category: 'hot',
        price: '$4.50',
        description: 'Creamy foam with perfect latte art',
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=600&fit=crop'
    },
    {
        id: 3,
        name: 'Latte',
        category: 'hot',
        price: '$4.75',
        description: 'Smooth espresso with steamed milk',
        image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600&h=600&fit=crop'
    },
    {
        id: 4,
        name: 'Cold Brew',
        category: 'cold',
        price: '$5.00',
        description: 'Smooth, refreshing cold-steeped coffee',
        image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600&h=600&fit=crop'
    },
    {
        id: 5,
        name: 'Iced Latte',
        category: 'cold',
        price: '$5.25',
        description: 'Chilled espresso with milk over ice',
        image: './assets/images/menu/Iced-Spanish-Latte-Recipe.jpg'
    },
    {
        id: 6,
        name: 'Mocha',
        category: 'specialty',
        price: '$5.50',
        description: 'Espresso with chocolate and whipped cream',
        image: './assets/images/menu/Black-and-white-mocha-craft-drink-2.jpeg'
    },
    {
        id: 7,
        name: 'Caramel Macchiato',
        category: 'specialty',
        price: '$5.75',
        description: 'Vanilla, espresso, and caramel drizzle',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=600&fit=crop'
    },
    {
        id: 8,
        name: 'Affogato',
        category: 'specialty',
        price: '$6.00',
        description: 'Espresso poured over vanilla ice cream',
        image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&h=600&fit=crop'
    }
];

const menuGrid = document.getElementById('menuGrid');
const filterButtons = document.querySelectorAll('.filter-btn');

function renderMenuItems(category = 'all') {
    const filteredItems = category === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === category);

    menuGrid.innerHTML = filteredItems.map((item, index) => `
    <div class="menu-item" style="animation-delay: ${index * 0.1}s">
      <div class="menu-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="menu-item-content">
        <div class="menu-item-header">
          <h3>${item.name}</h3>
          <span class="price">${item.price}</span>
        </div>
        <p class="description">${item.description}</p>
        <button class="btn btn-primary order-btn">Order Now</button>
      </div>
    </div>
  `).join('');
}

// Initialize menu
renderMenuItems();

// Filter button handlers
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const category = button.getAttribute('data-category');
        renderMenuItems(category);
    });
});

// ==================== GALLERY SLIDER ====================
const galleryImages = [
    {
        id: 1,
        title: 'Artisan Brewing',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&h=800&fit=crop'
    },
    {
        id: 2,
        title: 'Fresh Roasted Beans',
        image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&h=800&fit=crop'
    },
    {
        id: 3,
        title: 'Cozy Atmosphere',
        image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&h=800&fit=crop'
    },
    {
        id: 4,
        title: 'Latte Art Mastery',
        image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&h=800&fit=crop'
    },
    {
        id: 5,
        title: 'Premium Equipment',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&h=800&fit=crop'
    },
    {
        id: 6,
        title: 'Sweet Treats',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&h=800&fit=crop'
    }
];

let currentGallerySlide = 0;
const galleryMain = document.getElementById('galleryMain');
const galleryThumbnails = document.getElementById('galleryThumbnails');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');

function renderGallery() {
    // Render main slides
    galleryMain.innerHTML = galleryImages.map((image, index) => `
    <div class="gallery-slide ${index === 0 ? 'active' : ''} ${index === galleryImages.length - 1 ? 'prev' : ''} ${index === 1 ? 'next' : ''}">
      <img src="${image.image}" alt="${image.title}">
    </div>
  `).join('');

    // Render thumbnails
    galleryThumbnails.innerHTML = galleryImages.map((image, index) => `
    <div class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">
      <img src="${image.image}" alt="${image.title}">
    </div>
  `).join('');

    // Add thumbnail click handlers
    document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
        thumb.addEventListener('click', () => goToGallerySlide(index));
    });
}

function updateGallerySlides() {
    const slides = document.querySelectorAll('.gallery-slide');
    const thumbnails = document.querySelectorAll('.thumbnail');

    slides.forEach((slide, index) => {
        slide.classList.remove('active', 'prev', 'next');

        if (index === currentGallerySlide) {
            slide.classList.add('active');
        } else if (index === (currentGallerySlide - 1 + galleryImages.length) % galleryImages.length) {
            slide.classList.add('prev');
        } else if (index === (currentGallerySlide + 1) % galleryImages.length) {
            slide.classList.add('next');
        }
    });

    thumbnails.forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentGallerySlide);
    });
}

function nextGallerySlide() {
    currentGallerySlide = (currentGallerySlide + 1) % galleryImages.length;
    updateGallerySlides();
}

function prevGallerySlide() {
    currentGallerySlide = (currentGallerySlide - 1 + galleryImages.length) % galleryImages.length;
    updateGallerySlides();
}

function goToGallerySlide(index) {
    currentGallerySlide = index;
    updateGallerySlides();
}

// Initialize gallery
renderGallery();

// Gallery navigation handlers
galleryNext.addEventListener('click', nextGallerySlide);
galleryPrev.addEventListener('click', prevGallerySlide);

// ==================== CONTACT FORM ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    alert(`Thank you ${name}! We'll get back to you soon at ${email}.`);

    // Reset form
    contactForm.reset();
});

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ==================== PAGE LOAD ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('🎨 Aroma Coffee House - Luxury Edition Loaded! ☕');


// ==================== ORDER MODAL ====================
const orderModal = document.getElementById('orderModal');
const modalClose = document.getElementById('modalClose');
const orderForm = document.getElementById('orderForm');
const heroOrderBtns = document.querySelectorAll('.hero-order-btn');
const orderItemSelect = document.getElementById('orderItem');
const orderQuantity = document.getElementById('orderQuantity');
const decreaseQtyBtn = document.getElementById('decreaseQty');
const increaseQtyBtn = document.getElementById('increaseQty');

// Summary elements
const summaryItem = document.getElementById('summaryItem');
const summaryQuantity = document.getElementById('summaryQuantity');
const summaryPrice = document.getElementById('summaryPrice');
const summaryTotal = document.getElementById('summaryTotal');

// Open modal from hero buttons
heroOrderBtns.forEach(btn => {
    btn.addEventListener('click', () => openOrderModal());
});

// Open modal from menu item buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('order-btn')) {
        const menuItem = e.target.closest('.menu-item');
        const itemName = menuItem.querySelector('h3').textContent;
        openOrderModal(itemName);
    }
});

function openOrderModal(itemName = '') {
    orderModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Pre-select item if provided
    if (itemName) {
        const option = Array.from(orderItemSelect.options).find(
            opt => opt.value === itemName
        );
        if (option) {
            orderItemSelect.value = itemName;
            updateOrderSummary();
        }
    }
}

function closeOrderModal() {
    orderModal.classList.remove('active');
    document.body.style.overflow = '';
    orderForm.reset();
    updateOrderSummary();
}

// Close modal handlers
modalClose.addEventListener('click', closeOrderModal);

orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) {
        closeOrderModal();
    }
});

// Quantity controls
decreaseQtyBtn.addEventListener('click', () => {
    const currentQty = parseInt(orderQuantity.value);
    if (currentQty > 1) {
        orderQuantity.value = currentQty - 1;
        updateOrderSummary();
    }
});

increaseQtyBtn.addEventListener('click', () => {
    const currentQty = parseInt(orderQuantity.value);
    if (currentQty < 10) {
        orderQuantity.value = currentQty + 1;
        updateOrderSummary();
    }
});

orderQuantity.addEventListener('change', updateOrderSummary);
orderItemSelect.addEventListener('change', updateOrderSummary);

function updateOrderSummary() {
    const selectedOption = orderItemSelect.options[orderItemSelect.selectedIndex];
    const itemName = selectedOption.value;
    const price = parseFloat(selectedOption.getAttribute('data-price')) || 0;
    const quantity = parseInt(orderQuantity.value) || 1;
    const total = price * quantity;

    summaryItem.textContent = itemName || '-';
    summaryQuantity.textContent = quantity;
    summaryPrice.textContent = price > 0 ? `$${price.toFixed(2)}` : '$0.00';
    summaryTotal.textContent = `$${total.toFixed(2)}`;
}

// Form submission
orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(orderForm);
    const name = formData.get('customerName');
    const phone = formData.get('customerPhone');
    const address = formData.get('customerAddress');
    const item = formData.get('orderItem');
    const quantity = formData.get('orderQuantity');
    const total = summaryTotal.textContent;

    // Show success message
    alert(`Thank you, ${name}! Your order has been placed successfully!\n\nOrder Details:\n${quantity}x ${item}\nTotal: ${total}\n\nWe'll contact you at ${phone} for delivery confirmation.`);

    closeOrderModal();
});

// Escape key to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && orderModal.classList.contains('active')) {
        closeOrderModal();
    }
});
