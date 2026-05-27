import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// --- 1. Custom Lenis Smooth Scroll Configuration ---
// If Framer runtime has already initialized Lenis on window or S,
// we can either let it run or create a custom Lenis instance.
// To be safe and avoid double-scrolling, we check if Lenis is already running.
const initLenis = () => {
  const win = window as any;
  if (win.lenis) {
    console.log('Using pre-existing Lenis scroll instance.');
    return win.lenis;
  }
  
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
  });

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  document.documentElement.classList.add('lenis', 'lenis-smooth');
  lenis.on('scroll', ScrollTrigger.update);
  
  win.lenis = lenis;
  return lenis;
};

// --- 2. GSAP Entrance Appear Animations ---
const animations = [
  {
    selector: '[data-framer-appear-id="1xyii8q"]', // Hero image
    from: { scale: 1.1, opacity: 1 },
    to: { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out' },
    delay: 0,
  },
  {
    selector: '[data-framer-appear-id="pzcgpi"]', // Hero badge/tag
    from: { y: 20, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1.2, ease: 'back.out(0.8)' },
    delay: 0.1,
  },
  {
    selector: '[data-framer-appear-id="14k215f"]', // Social proof
    from: { y: 12, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1.2, ease: 'back.out(0.8)' },
    delay: 0.7,
  },
  {
    selector: '[data-framer-appear-id="1fiachq"]', // Primary button
    from: { y: 20, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1.2, ease: 'back.out(0.8)' },
    delay: 0.8,
  },
  {
    selector: '[data-framer-appear-id="18aea31"]', // Default card 1
    from: { y: 20, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1.2, ease: 'back.out(0.8)' },
    delay: 1.0,
  },
  {
    selector: '[data-framer-appear-id="1u1drae"]', // Default card 2
    from: { y: 20, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1.2, ease: 'back.out(0.8)' },
    delay: 1.0,
  },
];

const runEntranceAnimations = () => {
  animations.forEach(({ selector, from, to, delay }) => {
    // Find all matching elements (e.g. across Desktop/Tablet/Mobile variants)
    const elements = document.querySelectorAll(selector);
    
    elements.forEach((el) => {
      const htmlEl = el as HTMLElement;
      
      // Locate letter/word spans to stagger reveal them
      const spans = htmlEl.querySelectorAll('span[style*="opacity:0.001"], span[style*="opacity: 0.001"]');
      
      gsap.set(htmlEl, from);
      if (spans.length > 0) {
        gsap.set(spans, { opacity: 0, filter: 'blur(10px)', y: 20 });
      }

      gsap.to(htmlEl, {
        ...to,
        delay,
        onStart: () => {
          if (spans.length > 0) {
            gsap.to(spans, {
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
              stagger: 0.025,
              duration: 0.8,
              ease: 'power2.out',
            });
          }
        },
        onComplete: () => {
          // IMPORTANT: Clear inline styles after animation so that native CSS transitions
          // and :hover styles can apply without specificity conflict.
          gsap.set(htmlEl, { clearProps: 'all' });
          if (spans.length > 0) {
            spans.forEach((span) => {
              (span as HTMLElement).style.opacity = '';
              (span as HTMLElement).style.filter = '';
              (span as HTMLElement).style.transform = '';
            });
          }
        }
      });
    });
  });
};

// --- 3. Wait for React Hydration ---
const initApp = () => {
  initLenis();
  
  // We check if the root container is populated (indicating hydration is complete)
  const observer = new MutationObserver((_, obs) => {
    const rootEl = document.querySelector('[data-framer-root]');
    if (rootEl && rootEl.children.length > 0) {
      obs.disconnect();
      console.log('Hydration complete. Running entrance animations...');
      // Small timeout to ensure DOM finishes layout calculations
      setTimeout(runEntranceAnimations, 100);
    }
  });

  // Watch body for changes
  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  // Fallback: If hydration is already done or observer fails, run after 1.5 seconds
  setTimeout(() => {
    observer.disconnect();
    runEntranceAnimations();
  }, 1500);
};

// Execute on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// --- 4. Anchor Navigation Wrapper ---
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  const link = target.closest('a');
  
  if (link && link.hash) {
    const isSamePage =
      link.pathname === window.location.pathname ||
      link.pathname === '/' + window.location.pathname.split('/').pop();
      
    if (isSamePage) {
      const targetElement = document.querySelector(link.hash) as HTMLElement | null;
      if (targetElement) {
        e.preventDefault();
        
        const computedStyle = window.getComputedStyle(targetElement);
        const marginTop = parseInt(computedStyle.scrollMarginTop) || 0;
        
        const win = window as any;
        const scrollInstance = win.lenis || win.Lenis;
        if (scrollInstance) {
          scrollInstance.scrollTo(targetElement, {
            offset: -marginTop,
            duration: 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        }
      }
    }
  }
});
