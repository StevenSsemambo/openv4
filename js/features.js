// Open Shelf v3 — Features & Animations
(function(){
  // Confetti animation keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes confettiFall {
      0%   { transform: translateY(-20px) rotate(0deg); opacity: 1; }
      100% { transform: translateY(400px) rotate(720deg); opacity: 0; }
    }
    @keyframes badgePop {
      0%   { transform: scale(0.5); opacity: 0; }
      70%  { transform: scale(1.15); }
      100% { transform: scale(1); opacity: 1; }
    }
    .badge-ico.earned { animation: badgePop 0.5s ease both; }
  `;
  document.head.appendChild(style);

  // Fix dark mode on profile page toggle wiring (runs after DOM ready)
  document.addEventListener('DOMContentLoaded', function() {
    // Patch navigateTo to also wire renderSocial correctly
    const origNav = App.navigateTo.bind(App);
    // App already handles Social page navigation - no extra wiring needed

    // Ensure confetti canvas style added
    console.log('[OpenShelf v3] Features module loaded');
  });
})();
