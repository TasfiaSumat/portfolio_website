// Set after this file executes, to make loading easy to verify in DevTools.
window.portfolioScriptLoaded = true;

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const year = document.getElementById('year');
const toast = document.getElementById('toast');
const projectDialog = document.getElementById('projectDialog');
const dialogContent = document.getElementById('dialogContent');
const dialogClose = document.getElementById('dialogClose');
const backToTop = document.getElementById('backToTop');

// Type the two-line name once per page load, then remove the blinking cursor.
// The full text remains in HTML if scripts fail, and reduced-motion visitors
// see the complete name immediately.
function startNameTypewriter() {
  const lines = [...document.querySelectorAll('.hero-name .typewriter-line')];
  if (!lines.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = lines.map(line => line.querySelector('.typewriter-text'));
  if (targets.some(target => !target)) return;

  const texts = lines.map(line => line.dataset.text || line.textContent.trim());
  targets.forEach(target => { target.textContent = ''; });

  const characterDelay = 120; // milliseconds per character
  const pauseBetweenLines = 180;
  const cursorPauseAtEnd = 3000;

  function typeLine(lineIndex) {
    const target = targets[lineIndex];
    const characters = Array.from(texts[lineIndex]);
    let position = 0;
    target.classList.add('is-typing');

    function typeNextCharacter() {
      if (position < characters.length) {
        target.textContent += characters[position++];
        window.setTimeout(typeNextCharacter, characterDelay);
        return;
      }
      if (lineIndex + 1 < targets.length) {
        target.classList.remove('is-typing');
        window.setTimeout(() => typeLine(lineIndex + 1), pauseBetweenLines);
      } else {
        // Animation is over: keep the full name, stop blinking entirely.
        window.setTimeout(() => target.classList.remove('is-typing'), cursorPauseAtEnd);
      }
    }

    typeNextCharacter();
  }

  window.setTimeout(() => typeLine(0), 300);
}
startNameTypewriter();

const projectDetails = {
  retention: {
    eyebrow: 'Data analytics / Business intelligence',
    title: 'Customer Retention & Churn Analysis',
    intro: 'An AI-assisted case study using the IBM Telco public sample to explore churn and retention decisions.',
    bullets: ['7,043 customer records analysed using a relational SQL model.', 'Month-to-month customers show 42.71% churn versus 2.83% for two-year contracts.', 'Logistic regression achieved 0.844 ROC-AUC on a held-out snapshot test set.', 'Power BI and Plotly reports cover churn, risk segments and assumption-based campaign economics.', 'The data are a public sample, not longitudinal evidence; associations are not causal.'],
    tech: ['Python', 'SQL', 'Power BI', 'DAX', 'Scikit-learn', 'Plotly']
  },
  legal: {
    eyebrow: 'AI / NLP / Information Retrieval',
    title: 'Multilingual Legal Information Retrieval & RAG System',
    intro: 'A Bangla-English legal information retrieval system built for cross-lingual evidence retrieval.',
    bullets: [
      'Used BGE-M3 for multilingual dense representations.',
      'Combined FAISS-based dense retrieval with BM25 sparse retrieval.',
      'Added reranking before retrieval-augmented generation.',
      'Focused on retrieving supporting legal evidence across Bangla and English content.'
    ],
    tech: ['BGE-M3', 'FAISS', 'BM25', 'Reranking', 'RAG']
  },
  vision: {
    eyebrow: 'Computer Vision / Self-Supervised Learning',
    title: 'Object Detection with YOLO, RF-DETR & SSL',
    intro: 'An investigation of self-supervised feature transfer for object detection across multiple initialization strategies.',
    bullets: [
      'Compared DINOv3, SimCLR, BYOL, random initialization, and COCO-pretrained models.',
      'Worked with YOLO and RF-DETR object-detection approaches.',
      'Evaluated experiments using mAP, precision, recall, and F1.',
      'Focused on how learned representations transfer into downstream object-detection performance.'
    ],
    tech: ['YOLO', 'RF-DETR', 'DINOv3', 'SimCLR', 'BYOL', 'mAP', 'Precision', 'Recall', 'F1']
  }
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

if (year) year.textContent = new Date().getFullYear();

menuBtn?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('show');
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('show');
    menuBtn?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.placeholder-link').forEach(link => {
  link.addEventListener('click', event => {
    if (link.getAttribute('href') === '#') {
      event.preventDefault();
      showToast(`Add your real ${link.dataset.linkName || 'profile'} URL in index.html before publishing.`);
    }
  });
});

document.querySelectorAll('.project-detail-btn').forEach(button => {
  button.addEventListener('click', () => {
    const project = projectDetails[button.dataset.project];
    if (!project) return;

    dialogContent.innerHTML = `
      <div class="dialog-body">
        <span class="micro-label">${project.eyebrow}</span>
        <h2 id="dialogTitle">${project.title}</h2>
        <p>${project.intro}</p>
        <ul>${project.bullets.map(item => `<li>${item}</li>`).join('')}</ul>
        <div class="dialog-tech">${project.tech.map(item => `<span>${item}</span>`).join('')}</div>
      </div>
    `;

    projectDialog.showModal();
  });
});

dialogClose?.addEventListener('click', () => projectDialog.close());
projectDialog?.addEventListener('click', event => {
  const rect = projectDialog.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) projectDialog.close();
});

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// IntersectionObserver is supported in modern browsers. The fallback keeps content
// visible if it is unavailable rather than leaving sections hidden forever.
const revealElements = document.querySelectorAll('.reveal');
const sections = [...document.querySelectorAll('main section[id]')];
const navAnchors = [...document.querySelectorAll('.nav-links a')];

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js-ready');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => revealObserver.observe(element));

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach(link =>
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)
      );
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

  sections.forEach(section => navObserver.observe(section));
} else {
  revealElements.forEach(element => element.classList.add('visible'));
}


/* =========================================================
   Micro-interactions (v9): classic cursor is handled in CSS,
   with a single click sparkle and the "currently building" reveal.
   No extra pointer-following DOM elements. Disabled for reduced motion
   and on touch/mobile devices. Does not change any text or links.
   ========================================================= */
(function initRetroMicroInteractions() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  // Trigger the existing chips only when they enter the viewport.
  const buildStrip = document.querySelector('.build-strip');
  if (buildStrip) {
    if ('IntersectionObserver' in window && !reducedMotion.matches) {
      const stripObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            buildStrip.classList.add('is-awake');
            stripObserver.disconnect();
            break;
          }
        }
      }, { threshold: 0.2 });
      stripObserver.observe(buildStrip);
    } else {
      buildStrip.classList.add('is-awake');
    }
  }

  if (!finePointer.matches || reducedMotion.matches) return;

  document.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' ||
        reducedMotion.matches || !finePointer.matches ||
        !event.target.closest('a, button, [role="button"]')) return;
    const spark = document.createElement('span');
    spark.className = 'retro-click-spark';
    spark.setAttribute('aria-hidden', 'true');
    spark.style.left = `${event.clientX}px`;
    spark.style.top = `${event.clientY}px`;
    document.body.append(spark);
    spark.addEventListener('animationend', () => spark.remove(), { once: true });
  });

})();

const previewDescriptions = {"1":'Executive overview with churn KPIs and contract comparisons',"2":'Customer segmentation by payment method, support and security',"3":'Retention campaign financial scenario comparison',"4":'Holdout logistic regression evaluation and risk deciles'};
document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => {
 const key=button.dataset.preview;
 if (!Object.hasOwn(previewDescriptions,key)) return;
 const path=`./assets/projects/retention/${key}.png`;
 const img=document.getElementById('dashboard-preview'); img.src=path; img.alt=previewDescriptions[key];
 document.getElementById('dashboard-image-link').href=path;
 document.querySelectorAll('[data-preview]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
}));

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



/* =====================================================
   ABOUT ME — GSAP ENTRANCE ANIMATION
   ===================================================== */

(function initAboutAnimation() {

    const about = document.querySelector("#about");

    if (!about) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    // Keep the section functional if GSAP fails to load.
    if (typeof window.gsap === "undefined") return;

    const heading = about.querySelector(".about-intro h2");

    const paragraphs = about.querySelectorAll(
        ".about-intro p"
    );

    const divider = about.querySelector(".about-divider");

    const degree = about.querySelector(".about-degree");

    const stats = about.querySelectorAll(".about-stat");

    const icons = about.querySelectorAll(".about-icon");

    function animateAbout() {

        const timeline = gsap.timeline({
            defaults: {
                ease: "power3.out"
            }
        });

        // Heading
        timeline.from(heading, {
            opacity: 0,
            y: 14,
            duration: 0.45,
            clearProps: "all"
        });

        // Introduction
        timeline.from(paragraphs, {
            opacity: 0,
            y: 10,
            duration: 0.4,
            stagger: 0.1,
            clearProps: "all"
        }, "-=0.25");

        // Draw the divider from left to right
        timeline.from(divider, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.5,
            clearProps: "all"
        }, "-=0.2");

        // Education
        timeline.from(degree, {
            opacity: 0,
            y: 10,
            duration: 0.4,
            clearProps: "all"
        }, "-=0.3");

        // Sequential academic card reveal
        timeline.from(stats, {
            opacity: 0,
            y: 14,
            scale: 0.98,
            stagger: 0.12,
            duration: 0.45,
            clearProps: "all"
        }, "-=0.2");

        // Subtle icon entrance
        timeline.from(icons, {
            scale: 0.85,
            opacity: 0,
            stagger: 0.1,
            duration: 0.3,
            clearProps: "all"
        }, "-=0.35");

    }

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        animateAbout();

                        observer.disconnect();

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        observer.observe(about);

    } else {

        animateAbout();

    }

})();
/* =========================================================
   EXPERIENCE TIMELINE — bottom to top build
   ========================================================= */
/* Experience: chronological timeline, no external dependency. */
(function initHorizontalCareer(){
  const section=document.querySelector('#experience');
  const track=section?.querySelector('.career-track');
  if(!track || track.dataset.initialized) return;
  track.dataset.initialized='true';
  const entries=[...track.querySelectorAll('.career-entry')];
  const dots=entries.map(e=>e.querySelector('.career-dot'));
  const rail=track.querySelector('.career-rail');
  const progress=track.querySelector('.career-progress');
  const mobile=matchMedia('(max-width:760px)');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let animations=[], started=false, queued=false;
  function measure(){
    const t=track.getBoundingClientRect(), positions=dots.map(d=>{const r=d.getBoundingClientRect();return {x:r.left+r.width/2-t.left,y:r.top+r.height/2-t.top};});
    const a=positions[0],b=positions.at(-1);
    if(mobile.matches){Object.assign(rail.style,{left:`${a.x-1.5}px`,top:`${a.y}px`,width:'3px',height:`${b.y-a.y}px`});}
    else{Object.assign(rail.style,{left:`${a.x}px`,top:`${a.y-1.5}px`,width:`${b.x-a.x}px`,height:'3px'});}
    const axis=mobile.matches?'y':'x';
    return positions.map(p=>(p[axis]-a[axis])/Math.max(1,b[axis]-a[axis]));
  }
  function finish(){animations.forEach(a=>a.cancel());animations=[];track.classList.remove('career-waiting');}
  function play(){
    started=true;finish();const ratios=measure();
    if(reduced.matches||!progress.animate)return;
    const axis=mobile.matches?'Y':'X', travel=1600, lead=180;
    const animate=(el,frames,options)=>{const a=el.animate(frames,{fill:'backwards',...options});animations.push(a);return a;};
    animate(progress,[{transform:`scale${axis}(0)`},{transform:`scale${axis}(1)`}],{duration:travel,delay:lead,easing:'linear'});
    entries.forEach((e,i)=>{
      const delay=i===0?0:lead+ratios[i]*travel;
      animate(e.querySelector('.career-date'),[{opacity:0,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:280,delay,easing:'ease-out'});
      animate(dots[i],[{opacity:0,scale:'.65'},{opacity:1,scale:'1'}],{duration:250,delay,easing:'ease-out'});
      animate(e.querySelector('.career-stem'),[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:200,delay:delay+80,easing:'ease-out'});
      animate(e.querySelector('.career-card'),[{opacity:0,translate:'0 -10px'},{opacity:1,translate:'0 0'}],{duration:450,delay:delay+170,easing:'cubic-bezier(.22,1,.36,1)'});
    });
  }
  const supported=typeof progress.animate==='function';
  function update(){
    queued=false;
    if(reduced.matches || !supported){finish();started=false;return;}
    const w=section.querySelector('.career-window').getBoundingClientRect();
    const r=track.getBoundingClientRect();
    const vh=window.innerHeight;
    // Reset only after the entire window has left the viewport.
    if(w.bottom<=0 || w.top>=vh){
      if(started){finish();started=false;}
      track.classList.add('career-waiting');
      return;
    }
    if(started)return;
    const available=Math.max(1,vh-80);
    const required=Math.min(r.height,available*(mobile.matches?.35:.72));
    const visible=Math.max(0,Math.min(r.bottom,vh)-Math.max(r.top,Math.min(80,vh*.15)));
    // Also reveal when a tall section is entered from below.
    if(visible>=required || track.contains(document.activeElement))play();
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}
  measure();
  if(supported && !reduced.matches)track.classList.add('career-waiting');
  if('ResizeObserver' in window)new ResizeObserver(()=>{measure();schedule();}).observe(track);
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(schedule,{threshold:[0,.1,.25,.5,.75,1]});
    observer.observe(section.querySelector('.career-window'));
    observer.observe(track);
  }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',()=>{measure();schedule();},{passive:true});
  mobile.addEventListener('change',()=>{finish();measure();schedule();});
  reduced.addEventListener('change',()=>{finish();started=false;schedule();});
  track.addEventListener('focusin',()=>{if(!started)play();});
  schedule();
})();


/* Research card spread — optional GSAP ScrollTrigger + native scroll fallback. */
(() => {
  function initResearchSpread() {
    const root = document.querySelector('#research.research-spread');
    if (!root || root.dataset.rsReady) return;
    const scene = root.querySelector('.rs-scene');
    const heading = root.querySelector('.rs-heading');
    const deck = root.querySelector('.rs-deck');
    const cards = [...root.querySelectorAll('.rs-card')];
    if (!scene || !heading || !deck || !cards.length) return;
    root.dataset.rsReady = 'true';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const compact = matchMedia('(max-width: 480px)');
    const clamp = (x) => Math.min(1, Math.max(0,x));
    const smooth = (x) => { x=clamp(x); return x*x*(3-2*x); };
    let offsets = [], headingX = 0, progress = 1, frame = 0, trigger = null;
    let resizeFrame = 0, target = 1, lastTick = 0;
    function measure() {
      headingX = Math.max(0,(scene.clientWidth-heading.offsetWidth)/2-heading.offsetLeft);
      const cols = getComputedStyle(deck).gridTemplateColumns.split(/\s+/).length;
      offsets = cards.map((card,i) => {
        // Desktop: one centered overlapping deck. Tablet: one deck per row.
        const rowStart = Math.floor(i/cols)*cols;
        const rowCount = Math.min(cols,cards.length-rowStart);
        const layer = i-rowStart-(rowCount-1)/2;
        return {x:deck.clientWidth/2-card.offsetLeft-card.offsetWidth/2+layer*16,
                y:layer*2};
      });
    }
    function clearMotion() {
      heading.style.transform='';
      cards.forEach(card=>{card.style.transform='';card.style.zIndex='';});
      scene.classList.remove('rs-moving');
    }
    function render(value) {
      progress=clamp(value);
      if(reduced.matches || compact.matches || progress===1){clearMotion();return;}
      progress=clamp(progress/.85);
      if(progress===1){clearMotion();return;}
      const h=smooth(progress/.92);
      heading.style.transform=`translate3d(${headingX*(1-h)}px,0,0)`;
      scene.classList.add('rs-moving');
      cards.forEach((card,i)=>{
        const spread=smooth((progress-i*.035)/(1-i*.035));
        const offset=offsets[i]||{x:0,y:0};
        const remain=1-spread;
        card.style.transform=`translate3d(${offset.x*remain}px,${offset.y*remain}px,0) scale(${1-.045*remain})`;
        card.style.zIndex=String(cards.length-i);
      });
    }
    const inner=root.querySelector('.rs-inner');
    function readTarget(){
      const distance=root.clientHeight-inner.offsetHeight-parseFloat(getComputedStyle(root).paddingTop)-parseFloat(getComputedStyle(root).paddingBottom);
      return clamp((inner.getBoundingClientRect().top-root.getBoundingClientRect().top-parseFloat(getComputedStyle(root).paddingTop))/Math.max(1,distance));
    }
    function requestUpdate(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;render(readTarget());});}
    function stop(){
      window.removeEventListener('scroll',requestUpdate);
      if(frame){cancelAnimationFrame(frame);frame=0;}
      root.classList.remove('rs-pinned');
    }
    function setup(){
      stop();measure();
      if(reduced.matches||compact.matches){render(1);return;}
      root.classList.add('rs-pinned');
      measure();
      window.addEventListener('scroll',requestUpdate,{passive:true});
      render(readTarget());
    }
    function onResize(){
      if(resizeFrame)cancelAnimationFrame(resizeFrame);
      resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;measure();if(reduced.matches||compact.matches)render(1);else requestUpdate();});
    }
    window.addEventListener('resize',onResize,{passive:true});
    if('ResizeObserver' in window) new ResizeObserver(onResize).observe(deck);
    [reduced,compact].forEach(q=>{if(q.addEventListener)q.addEventListener('change',setup);else if(q.addListener)q.addListener(setup);});
    if(document.fonts && document.fonts.ready)document.fonts.ready.then(onResize);
    setup();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initResearchSpread,{once:true});else initResearchSpread();
})();
