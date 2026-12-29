import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useActiveEffects } from './config/effectsConfig';
import { BlossomPetalsBackdrop } from './components/BlossomPetalsBackdrop';
import { HeroSection } from './components/HeroSection';
import { KitchenGlimpsesSection } from './components/KitchenGlimpsesSection';
import { MenuBoardSection } from './components/MenuBoardSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { OpeningIntro } from './components/OpeningIntro';
import { OrderSheet } from './components/OrderSheet';
import { OurStorySection } from './components/OurStorySection';
import { VisitAndFooterSection } from './components/VisitAndFooterSection';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [orderOpen, setOrderOpen] = useState(false);
  const { flags, isPhone } = useActiveEffects();
  const [introDone, setIntroDone] = useState(() => !flags.premiumOpeningIntro);
  const lenisRef = useRef<Lenis | null>(null);
  const wipeRef = useRef<HTMLDivElement | null>(null);
  const wipeBusyRef = useRef(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    if (!flags.smoothScrollLenis) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [flags.smoothScrollLenis]);

  const navigateToSection = useCallback(
    (targetId: 'top' | 'menu') => {
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const scrollNow = () => {
        const y =
          targetId === 'top'
            ? 0
            : Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - 104);
        if (lenisRef.current) {
          lenisRef.current.scrollTo(y, { immediate: true });
        } else {
          window.scrollTo({ top: y, behavior: 'auto' });
        }
        window.history.replaceState(null, '', `#${targetId}`);
      };

      if (!flags.homeMenuWipeTransition || !wipeRef.current || wipeBusyRef.current) {
        if (lenisRef.current && targetId !== 'top') {
          lenisRef.current.scrollTo(targetEl, { duration: 0.55 });
        } else {
          targetEl.scrollIntoView({ behavior: flags.smoothScrollLenis ? 'smooth' : 'auto' });
        }
        window.history.replaceState(null, '', `#${targetId}`);
        return;
      }

      wipeBusyRef.current = true;
      const el = wipeRef.current;
      gsap.killTweensOf(el);
      gsap
        .timeline({
          onComplete: () => {
            gsap.set(el, { display: 'none', xPercent: -100 });
            wipeBusyRef.current = false;
          },
        })
        .set(el, { display: 'block', xPercent: -100 })
        .to(el, { xPercent: 0, duration: 0.15, ease: 'power2.inOut' })
        .call(scrollNow)
        .to(el, { xPercent: 100, duration: 0.17, ease: 'power2.out' }, '+=0.03');
    },
    [flags.homeMenuWipeTransition, flags.smoothScrollLenis],
  );

  return (
    <div
      data-button-press={flags.buttonPressSink ? 'true' : 'false'}
      className="relative min-h-dvh bg-[#FBF5E8] text-[#1D1A17]"
    >
      <OpeningIntro enabled={flags.premiumOpeningIntro} onComplete={handleIntroComplete} />
      <BlossomPetalsBackdrop enabled={flags.backgroundBlossomLeaves} isPhone={isPhone} />

      <div
        ref={wipeRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 hidden border-r-[6px] border-[#F2B233] bg-[#14432A]"
      />

      <Navbar
        onOpenOrder={() => setOrderOpen(true)}
        onNavigateSection={navigateToSection}
      />
      <main className="relative z-10">
        <HeroSection
          introDone={introDone}
          onOpenOrder={() => setOrderOpen(true)}
          onNavigateMenu={() => navigateToSection('menu')}
        />
        <MenuBoardSection onOpenOrder={() => setOrderOpen(true)} />
        <OurStorySection />
        <KitchenGlimpsesSection />
        <VisitAndFooterSection />
      </main>
      <MobileStickyBar onOpenOrder={() => setOrderOpen(true)} />
      <OrderSheet open={orderOpen} onClose={() => setOrderOpen(false)} />
    </div>
  );
}

export default App;
