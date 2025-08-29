const buttons = document.querySelectorAll('.categories button');
const cards = document.querySelectorAll('.card');
const modal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const closeModal = document.getElementById('closeModal');

// Filter videos
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.categories button.active').classList.remove('active');
    btn.classList.add('active');
    const category = btn.getAttribute('data-category');

    cards.forEach(card => {
      if (category === "All" || card.getAttribute('data-category') === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Open modal with video
cards.forEach(card => {
  card.addEventListener('click', () => {
    const videoSrc = card.getAttribute('data-video');
    modalVideo.src = videoSrc;
    modal.style.display = 'flex';
    modalVideo.play();
  });
});

// Close modal
closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
  modalVideo.pause();
  modalVideo.src = '';
});

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
    modalVideo.pause();
    modalVideo.src = '';
  }
});
