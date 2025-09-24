// Portfolio Data
const portfolioItems = [
    {
        id: 1,
        title: "TikTok Ad Campaign",
        category: "short-form",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Engaging short-form content for TikTok marketing campaign"
    },
    {
        id: 2,
        title: "YouTube Documentary",
        category: "long-form",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "45-minute documentary on urban sustainability"
    },
    {
        id: 3,
        title: "Gaming Montage",
        category: "gaming",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Action-packed gaming highlights montage"
    },
    {
        id: 4,
        title: "Football Highlights",
        category: "football",
        image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Weekly football highlights with dynamic editing"
    },
    {
        id: 5,
        title: "Product Showcase",
        category: "ecommerce",
        image: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "eCommerce product video for online store"
    },
    {
        id: 6,
        title: "Environmental Doc",
        category: "documentary",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Documentary on climate change impacts"
    },
    {
        id: 7,
        title: "Cinematic Color Grade",
        category: "color",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Professional color grading for cinematic look"
    },
    {
        id: 8,
        title: "Anime Music Video",
        category: "anime",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "AMV featuring popular anime sequences"
    },
    {
        id: 9,
        title: "Brand Commercial",
        category: "ads",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "30-second TV commercial for fashion brand"
    },
    {
        id: 10,
        title: "Instagram Reels Series",
        category: "short-form",
        image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Series of engaging Reels for fitness influencer"
    },
    {
        id: 11,
        title: "Podcast Video Edit",
        category: "long-form",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Full podcast episode with visual elements"
    },
    {
        id: 12,
        title: "Anime Opening Recreation",
        category: "anime",
        image: "https://images.unsplash.com/photo-1633797895918-6ee0e6b61b39?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Recreation of popular anime opening sequence"
    }
];

// DOM Elements
const portfolioGrid = document.querySelector('.portfolio-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.querySelector('.lightbox');
const lightboxClose = document.querySelector('.lightbox-close');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

// Initialize Portfolio
function initPortfolio() {
    displayPortfolioItems(portfolioItems);
    
    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            if (filter === 'all') {
                displayPortfolioItems(portfolioItems);
            } else {
                const filteredItems = portfolioItems.filter(item => item.category === filter);
                displayPortfolioItems(filteredItems);
            }
        });
    });
}

// Display Portfolio Items
function displayPortfolioItems(items) {
    portfolioGrid.innerHTML = '';
    
    items.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.setAttribute('data-category', item.category);
        
        portfolioItem.innerHTML = `
            <div class="portfolio-img">
                <img src="${item.image}" alt="${item.title}">
                <div class="portfolio-overlay">
                    <div class="play-btn" data-id="${item.id}">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
            </div>
            <div class="portfolio-content">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <span class="category">${item.category}</span>
            </div>
        `;
        
        portfolioGrid.appendChild(portfolioItem);
    });
    
    // Add event listeners to play buttons
    document.querySelectorAll('.play-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const itemId = parseInt(btn.getAttribute('data-id'));
            openLightbox(itemId);
        });
    });
}

// Open Lightbox
function openLightbox(itemId) {
    const item = portfolioItems.find(i => i.id === itemId);
    
    if (item) {
        const lightboxVideo = document.querySelector('.lightbox-video');
        const lightboxTitle = document.querySelector('.lightbox-info h3');
        const lightboxDesc = document.querySelector('.lightbox-info p');
        
        // In a real implementation, you would embed a video player here
        lightboxVideo.innerHTML = `
            <i class="fas fa-play" style="font-size: 4rem;"></i>
            <p style="margin-top: 20px;">Video Preview: ${item.title}</p>
        `;
        
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.description;
        
        lightbox.classList.add('active');
    }
}

// Close Lightbox
lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

// Close lightbox when clicking outside content
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});

// Initialize the portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', initPortfolio);