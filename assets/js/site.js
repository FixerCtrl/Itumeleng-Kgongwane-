if (window.location.protocol === 'https:') {
  const canonical = document.createElement('link');
  canonical.rel = 'canonical';
  canonical.href = `${window.location.origin}${window.location.pathname}`;
  document.head.append(canonical);

  let socialUrl = document.querySelector('meta[property="og:url"]');
  if (!socialUrl) {
    socialUrl = document.createElement('meta');
    socialUrl.setAttribute('property', 'og:url');
    document.head.append(socialUrl);
  }
  socialUrl.content = canonical.href;
}

const progress = document.createElement('div');
progress.className = 'reading-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.append(progress);

const updateReadingProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? Math.min(100, Math.max(0, window.scrollY / scrollable * 100)) : 0;
  progress.style.transform = `scaleX(${percent / 100})`;
};

window.addEventListener('scroll', updateReadingProgress, { passive: true });
window.addEventListener('resize', updateReadingProgress);
updateReadingProgress();

const backToTop = document.createElement('button');
backToTop.className = 'back-to-top';
backToTop.type = 'button';
backToTop.setAttribute('aria-label', 'Back to top');
backToTop.innerHTML = '<span aria-hidden="true">↑</span>';
document.body.append(backToTop);

const updateBackToTop = () => {
  backToTop.classList.toggle('visible', window.scrollY > 600);
};

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();

const privacyNoticeKey = 'itumeleng-privacy-notice-dismissed';
let showPrivacyNotice = true;
try {
  showPrivacyNotice = sessionStorage.getItem(privacyNoticeKey) !== 'true';
} catch (error) {
  console.warn('Unable to read the privacy notice session state.', error);
}

if (showPrivacyNotice) {
  const notice = document.createElement('aside');
  notice.className = 'privacy-notice';
  notice.setAttribute('aria-label', 'Privacy notice');
  notice.setAttribute('role', 'status');
  notice.setAttribute('aria-live', 'polite');

  const message = document.createElement('p');
  message.textContent = 'Privacy note: no analytics or advertising cookies. Worksheet progress stays in this browser; Google Fonts are loaded externally. ';

  const details = document.createElement('a');
  details.href = 'privacy.html';
  details.textContent = 'Privacy details';
  message.append(details);

  const dismiss = document.createElement('button');
  dismiss.className = 'privacy-notice-dismiss';
  dismiss.type = 'button';
  dismiss.textContent = 'Dismiss';
  dismiss.setAttribute('aria-label', 'Dismiss privacy notice for this session');
  dismiss.addEventListener('click', () => {
    notice.remove();
    try {
      sessionStorage.setItem(privacyNoticeKey, 'true');
    } catch (error) {
      console.warn('Unable to save the privacy notice session state.', error);
    }
  });

  notice.append(message, dismiss);
  document.body.append(notice);
}
