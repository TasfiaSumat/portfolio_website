/* Load GSAP before this script. Native fallback remains functional. */
(() => {
  function init() {
    document.querySelectorAll('.tb').forEach(root => {
      if (root.dataset.tbReady) return;
      root.dataset.tbReady = 'true';
      const trigger = root.querySelector('.tb-trigger');
      const panel = root.querySelector('.tb-panel');
      const grid = root.querySelector('.tb-grid');
      const cards = [...root.querySelectorAll('.tb-card')];
      const lid = root.querySelector('.tb-lid');
      const hint = root.querySelector('.tb-hint');
      const chips = [...root.querySelectorAll('.tb-chip')];
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
      const gsap = window.gsap;
      const iconRoot = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/';
      root.querySelectorAll('[data-logo]').forEach(chip => {
        const name = chip.dataset.logo;
        const img = document.createElement('img');
        img.alt = ''; img.width = 18; img.height = 18;
        img.addEventListener('error', () => img.remove(), {once:true});
        img.src = `${iconRoot}${name}/${name}-original.svg`;
        chip.prepend(img);
      });
      root.querySelectorAll('img').forEach(img => {
        if (img.complete && !img.naturalWidth) img.remove();
        else img.addEventListener('error', () => img.remove(), {once:true});
      });
      let open = false, timeline;
      function sync() {
        trigger.setAttribute('aria-expanded', String(open));
        hint.textContent = open ? 'Click to put everything away' : 'Click to unpack my skills';
        root.classList.toggle('tb-open', open);
        panel.inert = !open;
        panel.setAttribute('aria-hidden', String(!open));
      }
      function settle() {
        if (gsap) gsap.set([...cards,...chips,lid], {clearProps:'transform,opacity,visibility'});
        panel.style.height = open ? 'auto' : '0px';
        panel.style.overflow = open ? 'visible' : 'hidden';
        if (open && !reduce.matches && gsap) gsap.set(lid,{rotation:-12,y:-2,transformOrigin:'left bottom'});
      }
      function toggle() {
        const startHeight = panel.getBoundingClientRect().height;
        timeline?.kill();
        open = !open;
        if (!open && panel.contains(document.activeElement)) trigger.focus();
        sync();
        if (!gsap || reduce.matches) { settle(); return; }
        panel.style.height = `${startHeight}px`;
        panel.style.overflow = 'hidden';
        timeline = gsap.timeline({defaults:{ease:'power3.out'},onComplete:settle});
        if (open) {
          // From a fully closed state, cards emerge from the toolbox in order.
          if (startHeight < 1) {
            gsap.set(cards,{autoAlpha:0,y:-16,scale:.97});
            gsap.set(chips,{autoAlpha:0,y:5});
          }
          timeline.to(lid,{rotation:-12,y:-2,transformOrigin:'left bottom',duration:.28},0)
            .to(panel,{height:()=>grid.getBoundingClientRect().height,duration:.62},0)
            .to(cards,{autoAlpha:1,y:0,scale:1,duration:.42,stagger:.055},.08)
            .to(chips,{autoAlpha:1,y:0,duration:.22,stagger:.012},.22);
        } else {
          timeline.to(chips,{autoAlpha:0,y:4,duration:.13,stagger:{each:.005,from:'end'}},0)
            .to(cards,{autoAlpha:0,y:-10,scale:.98,duration:.23,stagger:{each:.035,from:'end'}},.03)
            .to(panel,{height:0,duration:.45,ease:'power2.inOut'},.08)
            .to(lid,{rotation:0,y:0,duration:.26},.24);
        }
      }
      cards.forEach(card => card.addEventListener('pointermove', e => {
        if (e.pointerType === 'touch' || reduce.matches) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--tb-x', `${(e.clientX-r.left)/r.width*100}%`);
        card.style.setProperty('--tb-y', `${(e.clientY-r.top)/r.height*100}%`);
      }));
      reduce.addEventListener?.('change',()=>{timeline?.kill();settle();});
      trigger.addEventListener('click',toggle);
      sync(); settle();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
