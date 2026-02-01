// Three.js Scene Setup
const canvasContainer = document.createElement('div');
canvasContainer.id = 'canvas-container';
document.body.appendChild(canvasContainer);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
canvasContainer.appendChild(renderer.domElement);

// Particle System
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 1500;

const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 10;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Lighter colors for light theme - More vibrant for design focus
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.018,
    color: 0x6366f1, // Indigo
    transparent: true,
    opacity: 0.7,
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Floating 3D Objects - Enhanced for 3D web focus
const objects = [];
const objectCount = 15;

for (let i = 0; i < objectCount; i++) {
    const geometry = new THREE.IcosahedronGeometry(Math.random() * 0.3 + 0.1, 0);
    const material = new THREE.MeshPhongMaterial({
        color: Math.random() > 0.5 ? 0x8b5cf6 : 0x3b82f6,
        wireframe: true,
        transparent: true,
        opacity: 0.5,
    });
    const mesh = new THREE.Mesh(geometry, material);
    
    mesh.position.x = (Math.random() - 0.5) * 8;
    mesh.position.y = (Math.random() - 0.5) * 8;
    mesh.position.z = (Math.random() - 0.5) * 8;
    
    mesh.rotation.x = Math.random() * Math.PI;
    mesh.rotation.y = Math.random() * Math.PI;
    
    mesh.userData = {
        rotationSpeed: {
            x: (Math.random() - 0.5) * 0.015,
            y: (Math.random() - 0.5) * 0.015,
        },
        floatSpeed: Math.random() * 0.008 + 0.004,
        floatOffset: Math.random() * Math.PI * 2,
        initialY: mesh.position.y,
    };
    
    objects.push(mesh);
    scene.add(mesh);
}

// Lighting - Brighter for light theme
const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0x3b82f6, 0.6, 100);
pointLight1.position.set(10, 10, 10);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0x8b5cf6, 0.6, 100);
pointLight2.position.set(-10, -10, 10);
scene.add(pointLight2);

camera.position.z = 3;

// Scroll-based Object Movement
let scrollY = 0;

window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
    updateScrollProgress();
    updateActiveNav();
});

// Scroll Progress Bar
function updateScrollProgress() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollY / windowHeight) * 100;
    const progressBar = document.getElementById('scrollProgressBar');
    if (progressBar) {
        progressBar.style.width = scrollPercent + '%';
    }
}

// Back to Top Button
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (scrollY > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Sidebar Toggle Functionality
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');

function toggleSidebar() {
    hamburger.classList.toggle('active');
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
    document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
}

function closeSidebar() {
    hamburger.classList.remove('active');
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (hamburger) {
    hamburger.addEventListener('click', toggleSidebar);
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeSidebar);
}

// Close sidebar when clicking a link
const sidebarLinks = sidebar ? sidebar.querySelectorAll('.nav-link') : [];
sidebarLinks.forEach(link => {
    link.addEventListener('click', closeSidebar);
});

// Active Navigation Highlighting
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
}

// Custom Cursor
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    if (cursor) {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    }
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.25;
    cursorY += (mouseY - cursorY) * 0.25;
    
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    
    if (cursorFollower) {
        cursorFollower.style.left = followerX - 20 + 'px';
        cursorFollower.style.top = followerY - 20 + 'px';
    }
    
    requestAnimationFrame(animateCursor);
}

animateCursor();

// Cursor hover effect on interactive elements
const interactiveElements = document.querySelectorAll('a, button, .skill-card, .project-card, .timeline-item, .education-card, .contact-item, .cert-card, .nav-link, .hamburger');

interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (cursorFollower) {
            cursorFollower.classList.add('hover');
        }
    });
    
    el.addEventListener('mouseleave', () => {
        if (cursorFollower) {
            cursorFollower.classList.remove('hover');
        }
    });
});

// Animate on Scroll
const animateElements = document.querySelectorAll('.animate-on-scroll');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
});

animateElements.forEach(el => observer.observe(el));

// Typing Effect
const typingText = document.querySelector('.typing-text');
if (typingText) {
    const texts = [
        'Frontend Developer',
        'UI/UX Designer',
        'Data Analyst',
        '3D Web Developer',
        'Power BI Specialist'
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 40 : 80;
        
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 400;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    type();
}

// Animation Loop
let time = 0;

function animate() {
    requestAnimationFrame(animate);
    time += 0.001;
    
    // Animate particles
    particlesMesh.rotation.y = time * 0.04;
    particlesMesh.rotation.x = time * 0.015;
    
    // Animate objects
    objects.forEach((obj, i) => {
        obj.rotation.x += obj.userData.rotationSpeed.x;
        obj.rotation.y += obj.userData.rotationSpeed.y;
        
        const floatY = Math.sin(time * 1.5 + obj.userData.floatOffset) * 0.25;
        obj.position.y = obj.userData.initialY + floatY + (scrollY * 0.0008 * (i % 2 === 0 ? 1 : -1));
        
        obj.rotation.z += 0.003;
    });
    
    // Gentle camera movement based on scroll
    camera.position.x = Math.sin(time * 0.4) * 0.15;
    camera.position.y = Math.cos(time * 0.25) * 0.15;
    camera.lookAt(0, 0, 0);
    
    renderer.render(scene, camera);
}

animate();

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    // Close sidebar on resize to desktop
    if (window.innerWidth > 800) {
        closeSidebar();
    }
});

// Page Load Animation
window.addEventListener('load', () => {
    document.body.classList.add('loading');
    setTimeout(() => {
        document.body.classList.remove('loading');
    }, 500);
    
    // Initial nav highlight
    updateActiveNav();
});

// Add float animation to hero elements
document.querySelectorAll('.hero-content > *').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.15}s`;
});

// Add pulsing glow effect to buttons
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.boxShadow = '0 0 25px rgba(59, 130, 246, 0.45)';
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.3)';
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerOffset = 100;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Simulate form submission
        submitBtn.innerHTML = `
            <svg class="spinner" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
                <circle cx="12" cy="12" r="10"></circle>
            </svg>
            <span>Sending...</span>
        `;
        submitBtn.disabled = true;
        
        // Add spinner animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        setTimeout(() => {
            submitBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Message Sent!</span>
            `;
            submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            
            // Reset form
            setTimeout(() => {
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 2000);
        }, 1500);
    });
}

// Contact item hover sound effect (visual feedback)
document.querySelectorAll('.contact-item-modern').forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});
