/* Rotates a spotlight through the student stories.
   Link with: <script src="story-rotator.js" defer></script>

   - Every few seconds the next story becomes the active one and the list
     scrolls to it if it is not already in view.
   - Rotation stops while the visitor hovers or focuses the list, touches
     it, plays a video, switches tabs, scrolls the list off screen, or
     presses "Pause rotation".
   - With prefers-reduced-motion: reduce there is no automatic rotation and
     the Pause button is hidden. Previous and Next still work.
   - Optional: <ul class="stories" data-interval="8000"> changes the delay. */
(() => {
    const list = document.querySelector('.stories');
    const controls = document.querySelector('.story-controls');
    if (!list || !controls) return;

    const items = [...list.querySelectorAll('.story')];
    const videos = items.map((item) => item.querySelector('video'));
    const prev = controls.querySelector('[data-story="prev"]');
    const next = controls.querySelector('[data-story="next"]');
    const toggle = controls.querySelector('[data-story="toggle"]');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const delay = Number(list.dataset.interval) || 5000;

    let index = 0;
    let userPaused = false;
    let hovering = false;
    let focused = false;
    let visible = true;
    let touchedUntil = 0;
    let timer = null;

    const show = (i, scroll = true) => {
        index = (i + items.length) % items.length;
        items.forEach((item, n) => item.classList.toggle('is-active', n === index));
        if (scroll) {
            const gap = items[index].getBoundingClientRect().left - list.getBoundingClientRect().left;
            list.scrollBy({ left: gap, behavior: motion.matches ? 'auto' : 'smooth' });
        }
    };

    const videoPlaying = () => videos.some((v) => v && !v.paused && !v.ended);

    const canRotate = () =>
        !motion.matches && !userPaused && !hovering && !focused && visible &&
        !document.hidden && Date.now() > touchedUntil && !videoPlaying();

    const restart = () => {
        clearInterval(timer);
        timer = setInterval(() => { if (canRotate()) show(index + 1); }, delay);
    };

    const updateToggle = () => {
        toggle.textContent = userPaused ? 'Play rotation' : 'Pause rotation';
        toggle.hidden = motion.matches;
    };

    prev.addEventListener('click', () => { show(index - 1); restart(); });
    next.addEventListener('click', () => { show(index + 1); restart(); });
    toggle.addEventListener('click', () => { userPaused = !userPaused; updateToggle(); restart(); });

    /* Only the list itself pauses rotation, not the buttons, so pressing
       "Play rotation" with the mouse or keyboard starts it right away. */
    list.addEventListener('mouseenter', () => { hovering = true; });
    list.addEventListener('mouseleave', () => { hovering = false; });
    list.addEventListener('focusin', () => { focused = true; });
    list.addEventListener('focusout', (e) => { focused = list.contains(e.relatedTarget); });
    ['pointerdown', 'wheel', 'touchstart'].forEach((type) =>
        list.addEventListener(type, () => { touchedUntil = Date.now() + 8000; }, { passive: true })
    );

    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.25 })
        .observe(list);

    /* Starting a video makes its story the active one */
    videos.forEach((video, n) => {
        if (video) video.addEventListener('play', () => show(n, false));
    });

    motion.addEventListener('change', updateToggle);

    list.classList.add('stories--live');
    controls.hidden = false;
    show(0, false);
    updateToggle();
    restart();
})();