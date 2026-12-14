// Airmail. Share the game's AudioContext so app suspension freezes the score
// exactly where it left off. One loop continues through menus and retries.
(() => {
  const url = new URL('airmail.mp3', document.currentScript.src);
  let bus, pending;
  OrbitReview.music = (context, flying, muted) => {
    if (!context || (muted && !bus)) return;
    if (!bus) {
      bus = context.createGain();
      bus.gain.value = 0;
      bus.connect(context.destination);
    }
    const now = context.currentTime;
    bus.gain.setTargetAtTime(muted ? 0 : flying ? .035 : .022, now, muted ? .007 : .15);
    if (pending || muted) return;
    pending = fetch(url)
      .then(response => {
        if (!response.ok) throw new Error(response.statusText);
        return response.arrayBuffer();
      })
      .then(bytes => context.decodeAudioData(bytes))
      .then(buffer => {
        const source = context.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        const fade = context.createGain();
        fade.gain.setValueAtTime(0, context.currentTime);
        fade.gain.linearRampToValueAtTime(1, context.currentTime + .25);
        source.connect(fade).connect(bus);
        source.start();
      })
      .catch(() => { pending = null; }); // Offline. Retry on the next scene.
  };
})();
