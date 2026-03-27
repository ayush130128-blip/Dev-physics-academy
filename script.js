// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255,255,255,0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'rgba(255,255,255,0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Counter Animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current) + (target > 100 ? '+' : '%');
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target + (target > 100 ? '+' : '%');
            }
        };
        
        updateCounter();
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // Trigger counters when stats section is visible
            if (entry.target.classList.contains('stats')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Course Filter Functionality
function initCourseFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const courseCards = document.querySelectorAll('.course-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            courseCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.6s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Dynamic Notes Section
function initNotesSection() {
    const notesData = [
        { title: "Newton's Laws of Motion", category: "Mechanics", file: "newton.pdf", downloads: 1245 },
        { title: "Work Energy Theorem", category: "Mechanics", file: "work-energy.pdf", downloads: 987 },
        { title: "Schrödinger Equation", category: "Quantum", file: "schrodinger.pdf", downloads: 756 },
        { title: "Electromagnetic Waves", category: "Electrodynamics", file: "em-waves.pdf", downloads: 623 },
        { title: "Rotational Dynamics", category: "Mechanics", file: "rotation.pdf", downloads: 543 },
        { title: "Quantum Tunneling", category: "Quantum", file: "tunneling.pdf", downloads: 432 }
    ];
    
    const notesGrid = document.getElementById('notesGrid');
    const searchInput = document.getElementById('notesSearch');
    
    function renderNotes(notes) {
        notesGrid.innerHTML = notes.map(note => `
            <div class="note-card">
                <div class="note-header">
                    <h3>${note.title}</h3>
                    <span class="note-category">${note.category}</span>
                </div>
                <div class="note-footer">
                    <span class="downloads"><i class="fas fa-download"></i> ${note.downloads}</span>
                    <a href="#" class="btn btn-sm" onclick="downloadNote('${note.file}')">Download PDF</a>
                </div>
            </div>
        `).join('');
    }
    
    renderNotes(notesData);
    
    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredNotes = notesData.filter(note => 
            note.title.toLowerCase().includes(searchTerm) || 
            note.category.toLowerCase().includes(searchTerm)
        );
        renderNotes(filteredNotes);
    });
}

// Form Handling
function initForms() {
    // Admission Form
    const admissionForm = document.getElementById('admissionForm');
    if (admissionForm) {
        admissionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your application! We will contact you within 24 hours.');
            admissionForm.reset();
        });
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for contacting us! We will get back to you soon.');
            contactForm.reset();
        });
    }
}

// Download function for notes
function downloadNote(filename) {
    alert(`Downloading ${filename}... (Demo - In production, this would trigger actual download)`);
}

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initCourseFilter();
    initNotesSection();
    initForms();
    
    // Smooth scrolling for anchor links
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
});

// Preloader (optional)
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});