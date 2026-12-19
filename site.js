const legacySections = {
  '#rockhampton-visit': './pick-a-road/',
  '#gold-coast-visit': './pick-a-road/',
  '#next-trips': './pick-a-road/',
  '#journal': './pick-a-road/',
  '#shop': './last-page/',
  '#support': './last-page/',
  '#socials': './last-page/',
};

if (document.body.hasAttribute('data-home')) {
  const forwardLegacySection = () => {
    const section = window.location.hash;
    const page = legacySections[section];
    if (page) window.location.replace(`${page}${section}`);
  };
  forwardLegacySection();
  window.addEventListener('hashchange', forwardLegacySection);
}

const destinationTrack = document.querySelector('#destination-track');
if (destinationTrack) {
  const destinationControls = document.querySelectorAll('.destination-control');
  const firstTile = destinationTrack.querySelector('.destination-item');

  destinationControls.forEach((control) => {
    control.addEventListener('click', () => {
      const gap = Number.parseFloat(getComputedStyle(destinationTrack).columnGap) || 0;
      const distance = firstTile.getBoundingClientRect().width + gap;
      destinationTrack.scrollBy({ left: Number(control.dataset.direction) * distance });
    });
  });

  const updateDestinationControls = () => {
    const maxScroll = destinationTrack.scrollWidth - destinationTrack.clientWidth;
    destinationControls.forEach((control) => {
      control.disabled = Number(control.dataset.direction) < 0
        ? destinationTrack.scrollLeft <= 1
        : destinationTrack.scrollLeft >= maxScroll - 1;
    });
  };

  destinationTrack.addEventListener('scroll', updateDestinationControls, { passive: true });
  window.addEventListener('resize', updateDestinationControls);
  updateDestinationControls();
}

document.querySelector('#year').textContent = String(new Date().getFullYear());
