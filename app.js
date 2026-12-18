(() => {
  const soundToggle = document.getElementById('soundToggle');
  const soundLabel = document.getElementById('soundLabel');
  let audioContext;
  let masterGain;
  let melodyTimer;
  let noteIndex = 0;
  // A quiet, original three-note ambient motif, synthesized locally with Web Audio.
  const notes = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23];

  function playNote() {
    if (!audioContext || !masterGain || audioContext.state !== 'running') return;
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = notes[noteIndex++ % notes.length];
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(0.045, now + 0.12);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);
    oscillator.connect(envelope);
    envelope.connect(masterGain);
    oscillator.start(now);
    oscillator.stop(now + 1.7);
  }

  soundToggle.addEventListener('click', async () => {
    if (!audioContext) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        soundLabel.textContent = 'Audio no disponible';
        return;
      }
      audioContext = new AudioContextClass();
      masterGain = audioContext.createGain();
      masterGain.gain.value = 0.45;
      masterGain.connect(audioContext.destination);
    }
    if (audioContext.state === 'running' && soundToggle.getAttribute('aria-pressed') === 'true') {
      await audioContext.suspend();
      window.clearInterval(melodyTimer);
      soundToggle.setAttribute('aria-pressed', 'false');
      soundLabel.textContent = 'Activar música';
    } else {
      await audioContext.resume();
      playNote();
      melodyTimer = window.setInterval(playNote, 900);
      soundToggle.setAttribute('aria-pressed', 'true');
      soundLabel.textContent = 'Pausar música';
    }
  });

  const intentionInput = document.getElementById('intentionInput');
  const intentionText = document.getElementById('intentionText');
  const saveStatus = document.getElementById('saveStatus');
  const saveButton = document.getElementById('saveIntention');
  try {
    const saved = window.localStorage.getItem('new-year-2027-intention');
    if (saved) {
      intentionInput.value = saved;
      intentionText.textContent = saved;
      saveStatus.textContent = 'Tu intención sigue aquí.';
    }
  } catch (_) {
    // Storage can be disabled by browser privacy settings; the form still works in-session.
  }

  saveButton.addEventListener('click', () => {
    const value = intentionInput.value.trim();
    if (!value) {
      intentionInput.focus();
      intentionText.textContent = 'Este año quiero darme permiso para…';
      saveStatus.textContent = 'Escribe primero tu intención.';
      return;
    }
    intentionText.textContent = value;
    try {
      window.localStorage.setItem('new-year-2027-intention', value);
      saveStatus.textContent = 'Guardada en este dispositivo ✓';
    } catch (_) {
      saveStatus.textContent = 'Lista para este momento ✓';
    }
  });

  const canvas = document.getElementById('confetti');
  const context = canvas.getContext('2d');
  const wishButton = document.getElementById('wishButton');
  const wishResult = document.getElementById('wishResult');
  let particles = [];
  let frame = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function animateConfetti() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => p.y < window.innerHeight + 20 && p.life > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.life -= 1;
      p.rotation += p.spin;
      context.save();
      context.translate(p.x, p.y);
      context.rotate(p.rotation);
      context.globalAlpha = Math.min(1, p.life / 35);
      context.fillStyle = p.color;
      context.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      context.restore();
    }
    if (particles.length) frame = window.requestAnimationFrame(animateConfetti);
    else frame = 0;
  }

  function celebrate() {
    if (reducedMotion.matches) {
      wishResult.textContent = 'Tu deseo ya está en camino. Feliz 2027 ✧';
      return;
    }
    const colors = ['#e7cb87', '#c9b6f4', '#f2a98d', '#a8d2b0', '#f6f1e9'];
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.66;
    for (let i = 0; i < 115; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      particles.push({
        x: originX, y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        size: 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.18,
        life: 85 + Math.random() * 45,
      });
    }
    if (!frame) frame = window.requestAnimationFrame(animateConfetti);
    wishResult.textContent = 'Tu deseo ya está en camino. Feliz 2027 ✧';
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });
  wishButton.addEventListener('click', celebrate);
})();
