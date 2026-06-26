const video = document.getElementById('wildlifeVideo');
const btn = document.getElementById('toggleBtn');

function updateButtonLabel() {
  const visible = video.style.display !== 'none';
  if (!visible) {
    btn.textContent = 'Play Video';
    btn.setAttribute('aria-pressed', 'false');
  } else if (video.paused) {
    btn.textContent = 'Play Video';
    btn.setAttribute('aria-pressed', 'false');
  } else {
    btn.textContent = 'Hide Video';
    btn.setAttribute('aria-pressed', 'true');
  }
}

btn.addEventListener('click', () => {
  const isHidden = video.style.display === 'none';

  if (isHidden) {
    // Video is hidden -> show it and play
    video.style.display = 'block';
    video.play();
  } else if (video.paused) {
    // Visible but not playing -> play it
    video.play();
  } else {
    // Currently playing -> hide it (and pause so it doesn't play unseen)
    video.pause();
    video.style.display = 'none';
  }
  updateButtonLabel();
});

// Keep label in sync if user uses the native video controls directly
video.addEventListener('play', updateButtonLabel);
video.addEventListener('pause', updateButtonLabel);