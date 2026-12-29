import { useEffect, useState } from 'react';

/**
 * Master toggle config for every visual, motion, interaction, and 3D effect (1–22).
 * Flip any individual flag to `false` to disable that effect site-wide without touching components.
 */
export const EFFECTS_CONFIG = {
  // DEPTH AND SURFACE (1–6)
  /** 1. Three faint warm-dark shadow layers under the hero plate, food photos, and menu board */
  layeredSoftShadows: true,
  /** 2. Frosted glassmorphism on the sticky mobile Order/Call dock only */
  stickyBarGlassmorphism: true,
  /** 3. Tactile neumorphism on the Pure Veg filter toggle only */
  vegToggleNeumorphism: true,
  /** 4. Pillowy claymorphism on the small Veg badges only */
  vegBadgeClaymorphism: true,
  /** 5. Feather-light paper grain over page backgrounds only (never over food photos) */
  paperGrainBackground: true,
  /** 6. Single warm tawa-amber glow behind the hero plate */
  heroWarmTawaGlow: true,

  // MOTION (7–11)
  /** 7. Gentle parallax on kitchen photo wall (automatically OFF on phones & reduced motion) */
  kitchenParallax: true,
  /** 8. Story timeline draws as the user scrolls */
  storyScrollTimeline: true,
  /** 9. Smooth wheel scrolling with Lenis without blocking normal native touch scroll */
  smoothScrollLenis: true,
  /** 10. One-time entrance text reveal on the hero headline only */
  heroHeadlineReveal: true,
  /** 11. Quick wipe transition (<400ms) when navigating between Home and Menu */
  homeMenuWipeTransition: true,

  // HOVER AND TOUCH (12–16)
  /** 12. Menu food photos scale up to 1.05x on hover or tap */
  menuPhotoZoom: true,
  /** 13. All buttons sink slightly on active press */
  buttonPressSink: true,
  /** 14. Subtle magnetic cursor pull on the desktop hero Order button only (OFF on phones) */
  heroMagneticOrderButton: true,
  /** 15. Small floating "View" circle cursor over desktop kitchen gallery only (OFF on phones) */
  galleryCustomCursor: true,
  /** 16. Subtle <=4deg 3D tilt on desktop best-seller photos only (OFF on phones) */
  bestSellerTilt3D: true,

  // 3D AND SPECIAL (17–22)
  /** 17. Rapier rigid-body samosa & paratha plate drop once with replay */
  heroPhysicsDrop: true,
  /** 18. Rising soft steam particles above hot samosas & paratha */
  heroSteamParticles: true,
  /** 19. One storefront photo revealed through a hand-rolled paratha circle mask in Our Story */
  storyParathaCircleMask: true,
  /** 20. Slight background depth-of-field blur in the 3D hero (OFF on phones & reduced motion) */
  heroDepthOfField: true,
  /** 21. Brief premium opening signboard curtain before revealing hero */
  premiumOpeningIntro: true,
  /** 22. Gentle falling spring blossom petals & leaves across the background */
  backgroundBlossomLeaves: true,
} as const;

export type EffectFlagKey = keyof typeof EFFECTS_CONFIG;

export interface ActiveEffectsState {
  isPhone: boolean;
  reducedMotion: boolean;
  isTouchPointer: boolean;
  flags: Record<EffectFlagKey, boolean>;
}

function readEnvironment() {
  if (typeof window === 'undefined') {
    return {
      isPhone: false,
      reducedMotion: false,
      isTouchPointer: false,
    };
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarse = window.matchMedia('(pointer: coarse)').matches;
  const isPhoneWidth = window.innerWidth < 768;
  return {
    isPhone: isPhoneWidth || isCoarse,
    reducedMotion,
    isTouchPointer: isCoarse,
  };
}

/**
 * Resolves live runtime state for effects 1–22:
 * - Respects `prefers-reduced-motion` across all motion, parallax, tilt, zoom, physics, particles, DOF, intro & petals.
 * - Forces effects 7, 14, 15, 16, and 20 OFF on phones (<768px or coarse touch pointers).
 */
export function useActiveEffects(): ActiveEffectsState {
  const [env, setEnv] = useState(readEnvironment);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(pointer: coarse)');
    const sync = () => setEnv(readEnvironment());

    motionMq.addEventListener('change', sync);
    pointerMq.addEventListener('change', sync);
    window.addEventListener('resize', sync, { passive: true });

    return () => {
      motionMq.removeEventListener('change', sync);
      pointerMq.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  const allowMotion = !env.reducedMotion;
  const allowDesktopInteractive = !env.isPhone && allowMotion;

  return {
    isPhone: env.isPhone,
    reducedMotion: env.reducedMotion,
    isTouchPointer: env.isTouchPointer,
    flags: {
      layeredSoftShadows: EFFECTS_CONFIG.layeredSoftShadows,
      stickyBarGlassmorphism: EFFECTS_CONFIG.stickyBarGlassmorphism,
      vegToggleNeumorphism: EFFECTS_CONFIG.vegToggleNeumorphism,
      vegBadgeClaymorphism: EFFECTS_CONFIG.vegBadgeClaymorphism,
      paperGrainBackground: EFFECTS_CONFIG.paperGrainBackground,
      heroWarmTawaGlow: EFFECTS_CONFIG.heroWarmTawaGlow,

      kitchenParallax: EFFECTS_CONFIG.kitchenParallax && allowDesktopInteractive,
      storyScrollTimeline: EFFECTS_CONFIG.storyScrollTimeline && allowMotion,
      smoothScrollLenis: EFFECTS_CONFIG.smoothScrollLenis && allowMotion,
      heroHeadlineReveal: EFFECTS_CONFIG.heroHeadlineReveal && allowMotion,
      homeMenuWipeTransition: EFFECTS_CONFIG.homeMenuWipeTransition && allowMotion,

      menuPhotoZoom: EFFECTS_CONFIG.menuPhotoZoom && allowMotion,
      buttonPressSink: EFFECTS_CONFIG.buttonPressSink && allowMotion,
      heroMagneticOrderButton: EFFECTS_CONFIG.heroMagneticOrderButton && allowDesktopInteractive,
      galleryCustomCursor: EFFECTS_CONFIG.galleryCustomCursor && allowDesktopInteractive,
      bestSellerTilt3D: EFFECTS_CONFIG.bestSellerTilt3D && allowDesktopInteractive,

      heroPhysicsDrop: EFFECTS_CONFIG.heroPhysicsDrop && allowMotion,
      heroSteamParticles: EFFECTS_CONFIG.heroSteamParticles && allowMotion,
      storyParathaCircleMask: EFFECTS_CONFIG.storyParathaCircleMask,
      heroDepthOfField: EFFECTS_CONFIG.heroDepthOfField && allowDesktopInteractive,
      premiumOpeningIntro: EFFECTS_CONFIG.premiumOpeningIntro && allowMotion,
      backgroundBlossomLeaves: EFFECTS_CONFIG.backgroundBlossomLeaves && allowMotion,
    },
  };
}
