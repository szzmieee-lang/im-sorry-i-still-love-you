const hugButton = document.getElementById('hugButton');
const hugMessage = document.getElementById('hugMessage');
if (hugButton && hugMessage) {
  hugButton.addEventListener('click', () => {
    hugMessage.textContent = 'Sending you the gentlest virtual hug. Take your time. ♡';
    hugButton.textContent = 'Hug sent ♡';
  });
}
