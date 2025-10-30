// ============================
// Filter Functionality
// ============================
const filterButtons = document.querySelectorAll('.filter-btn');
const videoCards = document.querySelectorAll('.video-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Handle active button state safely
    const currentActive = document.querySelector('.filter-btn.active');
    if (currentActive) currentActive.classList.remove('active');
    button.classList.add('active');

    const category = button.getAttribute('data-category');

    // Smooth filtering animation
    videoCards.forEach(card => {
      if (category === 'all' || card.getAttribute('data-category') === category) {
        card.style.opacity = '0';
        setTimeout(() => {
          card.style.display = 'block';
          setTimeout(() => (card.style.opacity = '1'), 50);
        }, 150);
      } else {
        card.style.opacity = '0';
        setTimeout(() => {
          card.style.display = 'none';
        }, 200);
      }
    });
  });
});

// ============================
// Video Modal Functionality
// ============================
const modal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const closeBtn = document.querySelector('.close');

// Open modal when clicking on video card
videoCards.forEach(card => {
  card.addEventListener('click', () => {
    const videoSrc = card.querySelector('video').getAttribute('src');
    modalVideo.src = videoSrc;
    modal.style.display = 'flex';
    modalVideo.play();
  });
});

// Close modal on close button
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
  modalVideo.pause();
  modalVideo.src = ''; // Reset src for iOS autoplay fix
});

// Close modal on outside click
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
    modalVideo.pause();
    modalVideo.src = '';
  }
});

// ============================
// Optional: Responsive Navbar Toggle
// ============================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('open');
  });
}
