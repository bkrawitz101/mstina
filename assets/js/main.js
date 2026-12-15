document.addEventListener('DOMContentLoaded', () => {
  // Wrap every YouTube video player in the custom illustrated Cartoon TV frame + TV Fullscreen button
  const fsEnterIcon =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';
  const fsExitIcon =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';

  document.querySelectorAll('.video-embed').forEach((embed) => {
    if (embed.closest('.cartoon-tv')) return;
    const tv = document.createElement('div');
    tv.className = 'cartoon-tv';
    tv.innerHTML =
      '<div class="cartoon-tv__stage">' +
        '<div class="cartoon-tv__screen"></div>' +
        '<img class="cartoon-tv__frame" src="assets/images/cartoon-tv-frame.png" alt="" aria-hidden="true">' +
        '<button type="button" class="cartoon-tv__fs-btn" data-tooltip="TV Fullscreen" aria-label="Toggle TV fullscreen">' +
          fsEnterIcon +
        '</button>' +
      '</div>';

    embed.parentNode.insertBefore(tv, embed);
    tv.querySelector('.cartoon-tv__screen').appendChild(embed);

    const fsBtn = tv.querySelector('.cartoon-tv__fs-btn');
    const updateFsBtn = () => {
      const active = document.fullscreenElement === tv || document.webkitFullscreenElement === tv;
      fsBtn.innerHTML = active ? fsExitIcon : fsEnterIcon;
      fsBtn.setAttribute('data-tooltip', active ? 'Exit Fullscreen' : 'TV Fullscreen');
    };

    fsBtn.addEventListener('click', () => {
      const active = document.fullscreenElement === tv || document.webkitFullscreenElement === tv;
      if (active) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else {
        const req = tv.requestFullscreen || tv.webkitRequestFullscreen;
        if (req) req.call(tv);
      }
    });

    document.addEventListener('fullscreenchange', updateFsBtn);
    document.addEventListener('webkitfullscreenchange', updateFsBtn);
  });

  // Mobile menu toggle
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Dropdown toggle for click / touch devices
  document.querySelectorAll('.nav-item--has-sub > .nav-link').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = trigger.parentElement;
      const isOpen = parent.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item--has-sub')) {
      document.querySelectorAll('.nav-item--has-sub.is-open').forEach((el) => {
        el.classList.remove('is-open');
        const btn = el.querySelector('.nav-link');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Lightbox for document scan pages
  const docImages = document.querySelectorAll('.doc-page img');
  if (docImages.length > 0) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.innerHTML =
      '<button class="lightbox__close" aria-label="Close image">&times;</button>' +
      '<img class="lightbox__img" src="" alt="">';
    document.body.appendChild(lightbox);

    const lbImg = lightbox.querySelector('.lightbox__img');
    const closeBtn = lightbox.querySelector('.lightbox__close');

    const closeLightbox = () => lightbox.classList.remove('is-open');

    docImages.forEach((img) => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lightbox.classList.add('is-open');
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  // Contact form static notice
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('contact-status');
      if (status) {
        status.textContent =
          'Thank you for reaching out! Since this portfolio is hosted as a static site, please connect with Ms Tina directly via LinkedIn, Instagram, or Facebook below.';
      }
    });
  }

  // Interactive Lesson Plans: stage checklist, progress bar, accordions, print, & speech vocab
  const lpStages = document.querySelectorAll('.lp-stage');
  if (lpStages.length > 0) {
    const progressLabel = document.getElementById('lp-progress-label');
    const progressFill = document.getElementById('lp-progress-fill');

    const updateProgress = () => {
      const total = lpStages.length;
      const done = document.querySelectorAll('.lp-stage.is-done').length;
      if (progressLabel) {
        progressLabel.textContent = `${done} of ${total} stages completed`;
      }
      if (progressFill) {
        progressFill.style.width = `${Math.round((done / total) * 100)}%`;
      }
    };

    lpStages.forEach((stage) => {
      const header = stage.querySelector('.lp-stage__header');
      const checkbox = stage.querySelector('.lp-stage__check');
      const toggleBtn = stage.querySelector('.lp-stage__toggle');

      const toggleCollapse = () => {
        const collapsed = stage.classList.toggle('is-collapsed');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(!collapsed));
      };

      if (header) {
        header.addEventListener('click', (e) => {
          if (e.target === checkbox) return;
          toggleCollapse();
        });
      }

      if (checkbox) {
        checkbox.addEventListener('change', () => {
          stage.classList.toggle('is-done', checkbox.checked);
          updateProgress();
        });
      }
    });

    const expandAllBtn = document.getElementById('lp-expand-all');
    const collapseAllBtn = document.getElementById('lp-collapse-all');
    const printBtn = document.getElementById('lp-print');

    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', () => {
        lpStages.forEach((s) => {
          s.classList.remove('is-collapsed');
          const b = s.querySelector('.lp-stage__toggle');
          if (b) b.setAttribute('aria-expanded', 'true');
        });
      });
    }

    if (collapseAllBtn) {
      collapseAllBtn.addEventListener('click', () => {
        lpStages.forEach((s) => {
          s.classList.add('is-collapsed');
          const b = s.querySelector('.lp-stage__toggle');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    updateProgress();
  }

  // Click-to-pronounce vocabulary chips (prefers natural neural voices, with optional MP3 override)
  const vocabChips = document.querySelectorAll('.vocab-chip');
  if (vocabChips.length > 0) {
    let cachedVoice = null;
    const pickNaturalVoice = () => {
      if (!('speechSynthesis' in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      if (!voices.length) return null;

      // Priority order: warm, natural neural English voices over robotic system voices
      const preferred = [
        /Microsoft\s+(Jenny|Aria|Ana|Michelle).*Online.*Natural/i,
        /Google US English/i,
        /Ava\s*\(Premium\)/i,
        /Zoe\s*\(Premium\)/i,
        /Siri/i,
        /Samantha\s*\(Enhanced\)/i,
        /Karen\s*\(Enhanced\)/i,
        /Allison\s*\(Enhanced\)/i,
        /Google UK English Female/i,
      ];
      for (const rx of preferred) {
        const match = voices.find((v) => rx.test(v.name));
        if (match) return match;
      }
      // Fallback: any en-US non-novelty voice
      const robotic = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Fred|Good News|Jester|Junior|Kathy|Organ|Ralph|Superstar|Trinoids|Whisper|Wobble|Zarvox/i;
      return (
        voices.find((v) => v.lang === 'en-US' && !robotic.test(v.name)) ||
        voices.find((v) => v.lang && v.lang.startsWith('en') && !robotic.test(v.name)) ||
        null
      );
    };

    if ('speechSynthesis' in window) {
      cachedVoice = pickNaturalVoice();
      window.speechSynthesis.onvoiceschanged = () => {
        cachedVoice = pickNaturalVoice();
      };
    }

    vocabChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const phrase = chip.getAttribute('data-speak') || chip.textContent.trim();
        const audioSrc = chip.getAttribute('data-audio');

        vocabChips.forEach((c) => c.classList.remove('is-speaking'));
        chip.classList.add('is-speaking');

        if (audioSrc) {
          const audio = new Audio(audioSrc);
          audio.onended = () => chip.classList.remove('is-speaking');
          audio.onerror = () => chip.classList.remove('is-speaking');
          audio.play().catch(() => chip.classList.remove('is-speaking'));
          return;
        }

        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(phrase);
          utterance.lang = 'en-US';
          const voice = cachedVoice || pickNaturalVoice();
          if (voice) utterance.voice = voice;
          utterance.rate = 0.95;
          utterance.pitch = 1.04;
          utterance.onend = () => chip.classList.remove('is-speaking');
          utterance.onerror = () => chip.classList.remove('is-speaking');
          window.speechSynthesis.speak(utterance);
        }
      });
    });
  }

  // Cartoon Forum / Discussion Thread: filter & Read Full Post toggles
  const chatPosts = document.querySelectorAll('.chat-post');
  if (chatPosts.length > 0) {
    document.querySelectorAll('.chat-more-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const post = btn.closest('.chat-post');
        if (!post) return;
        const clamped = post.classList.toggle('is-clamped');
        btn.textContent = clamped ? 'Read Full Post ▾' : 'Show Less ▴';
      });
    });

    const filterBtns = document.querySelectorAll('.forum-filter-btn');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        chatPosts.forEach((post) => {
          if (mode === 'tina') {
            post.classList.toggle('is-hidden', !post.classList.contains('chat-post--tina'));
          } else {
            post.classList.remove('is-hidden');
          }
        });
      });
    });

    const toggleAllBtn = document.getElementById('forum-toggle-all');
    if (toggleAllBtn) {
      let expandedAll = false;
      toggleAllBtn.addEventListener('click', () => {
        expandedAll = !expandedAll;
        document.querySelectorAll('.chat-post--collapsible').forEach((post) => {
          post.classList.toggle('is-clamped', !expandedAll);
          const btn = post.querySelector('.chat-more-btn');
          if (btn) btn.textContent = expandedAll ? 'Show Less ▴' : 'Read Full Post ▾';
        });
        toggleAllBtn.textContent = expandedAll ? 'Collapse Long Posts' : 'Expand All Posts';
      });
    }
  }

  // Observation Report Essay Accordion toolbar (header click is already handled by .lp-stage above)
  const obsCards = document.querySelectorAll('.obs-accordion');
  if (obsCards.length > 0) {
    const expBtn = document.getElementById('obs-expand-all');
    const colBtn = document.getElementById('obs-collapse-all');
    const prtBtn = document.getElementById('obs-print');

    if (expBtn) {
      expBtn.addEventListener('click', () => {
        obsCards.forEach((c) => {
          c.classList.remove('is-collapsed');
          const b = c.querySelector('.lp-stage__toggle');
          if (b) b.setAttribute('aria-expanded', 'true');
        });
      });
    }
    if (colBtn) {
      colBtn.addEventListener('click', () => {
        obsCards.forEach((c) => {
          c.classList.add('is-collapsed');
          const b = c.querySelector('.lp-stage__toggle');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
      });
    }
    if (prtBtn) {
      prtBtn.addEventListener('click', () => window.print());
    }
  }
});
