// Back link on case studies: returns visitors to the spot they left on the home page.
// Without this script, or when they did not come from the home page, the link goes to Selected Work.

const backLink = document.querySelector('.back, .back-link');
const startLength = history.length;

function samePage(a, b) {
  const path = url => url.pathname.replace(/index\.html$/, '');
  return a.origin === b.origin && path(a) === path(b);
}

backLink.addEventListener('click', e => {
  // Leave "open in a new tab" and similar clicks alone.
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

  const cameFromHome = document.referrer && samePage(new URL(document.referrer), new URL(backLink.href));
  // One step back is only the home page if nothing was added to the history since, such as the skip link.
  if (!cameFromHome || history.length < 2 || history.length !== startLength) return;

  e.preventDefault();
  history.back();
});
