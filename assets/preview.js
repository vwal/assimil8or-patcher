(() => {
  const screens = {
    loops: ['29-sample-markers', 'Loop waveform with green and red sample boundary triangles above the loop lines', 'sample-markers', 'Loop Start / Length'],
    speed: ['01-speed-off-wrap', 'Speed & Loop display with Speed off and loop travel set to Wrap', 'speed-loop', 'PITCH → Speed & Loop'],
    filter: ['02-filter-channel-lp24', 'Channel filter display with the low-pass response curve', 'filter-page', 'ENVELOPE → Filter'],
    grain: ['03-grain-off', 'Grain display with the grain engine off', 'grain-page', 'PHASE MOD → Grain']
  };
  const tabs = document.querySelector('.screen-tabs');
  const image = document.querySelector('#preview-image');
  const link = document.querySelector('#screen-route');
  tabs.hidden = false;
  tabs.addEventListener('click', event => {
    const button = event.target.closest('button[data-screen]');
    if (!button) return;
    const [file, description, chapter, route] = screens[button.dataset.screen];
    image.src = 'assets/screens/' + file + '.png';
    image.alt = description;
    link.href = 'manual.html#' + chapter;
    link.firstChild.textContent = route + ' ';
    for (const item of tabs.querySelectorAll('button')) item.setAttribute('aria-pressed', String(item === button));
  });
})();
