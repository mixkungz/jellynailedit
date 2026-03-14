// ===========================
// Jelly Nailed It — Scripts
// ===========================

// Create floating sparkles
function createSparkles() {
  const container = document.querySelector('.sparkles');
  const colors = ['#ffc2d4', '#c8b6ff', '#b8e0d2', '#ffd6a5', '#ff8fab'];

  for (let i = 0; i < 30; i++) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.animationDuration = (8 + Math.random() * 12) + 's';
    sparkle.style.animationDelay = Math.random() * 10 + 's';
    sparkle.style.width = sparkle.style.height = (3 + Math.random() * 5) + 'px';
    sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
    container.appendChild(sparkle);
  }
}

// Navbar scroll effect
function setupScrollEffect() {
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}


// Smooth scroll for anchor links
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
  createSparkles();
  setupScrollEffect();

  setupSmoothScroll();
});
