import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { useEffect } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };

export function prefersReducedMotion(): boolean {
    return (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
}

let activeLenis: Lenis | null = null;

/** Smooth-scrolls to an element, going through Lenis when it is active. */
export function scrollToSection(id: string, offset = -72): void {
    const el = document.getElementById(id);

    if (!el) {
        return;
    }

    if (activeLenis) {
        activeLenis.scrollTo(el, { offset, duration: 1.4 });
    } else {
        el.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Lenis smooth scrolling driven by the GSAP ticker and kept in sync
 * with ScrollTrigger. Disabled for users preferring reduced motion.
 */
export function useSmoothScroll(): void {
    useEffect(() => {
        if (prefersReducedMotion()) {
            return;
        }

        const isTouch = window.matchMedia(
            '(hover: none) and (pointer: coarse)',
        ).matches;
        const lenis = new Lenis({
            lerp: 0.11,
            smoothWheel: true,
            syncTouch: false,
            touchMultiplier: isTouch ? 1.4 : 2,
        });

        activeLenis = lenis;
        lenis.on('scroll', ScrollTrigger.update);
        const raf = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(raf);
            lenis.destroy();
            activeLenis = null;
        };
    }, []);
}

/**
 * Wires declarative scroll animations inside a scope:
 *  - [data-reveal]          fade/slide up when scrolled into view
 *  - [data-reveal="left"]   slide in from the left
 *  - [data-reveal="right"]  slide in from the right
 *  - [data-reveal-group]    stagger its direct children
 *  - [data-parallax]        slow vertical drift (value = strength, default 12)
 */
export function useScrollReveals(
    scope: React.RefObject<HTMLElement | null>,
): void {
    useGSAP(
        () => {
            if (prefersReducedMotion()) {
                return;
            }

            const root = scope.current;

            if (!root) {
                return;
            }

            /*
             * Tweens are created in a layout effect, before the browser paints,
             * so the hidden "from" state is never visible as a flash. clearProps
             * removes the inline styles once each reveal completes, and the
             * safety sweep below force-reveals anything a dead trigger leaves
             * hidden — content can never get stuck invisible.
             */
            const revealTweens: gsap.core.Tween[] = [];

            root.querySelectorAll<HTMLElement>('[data-reveal]').forEach(
                (el) => {
                    const dir = el.dataset.reveal;
                    const from: gsap.TweenVars = {
                        opacity: 0,
                        duration: 0.9,
                        ease: 'power3.out',
                    };

                    if (dir === 'left') {
                        from.x = -40;
                    } else if (dir === 'right') {
                        from.x = 40;
                    } else {
                        from.y = 36;
                    }

                    revealTweens.push(
                        gsap.from(el, {
                            ...from,
                            clearProps: 'opacity,transform',
                            scrollTrigger: {
                                trigger: el,
                                start: 'top 88%',
                                once: true,
                            },
                        }),
                    );
                },
            );

            root.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach(
                (group) => {
                    revealTweens.push(
                        gsap.from(group.children, {
                            opacity: 0,
                            y: 28,
                            duration: 0.75,
                            ease: 'power3.out',
                            stagger: 0.08,
                            clearProps: 'opacity,transform',
                            scrollTrigger: {
                                trigger: group,
                                start: 'top 88%',
                                once: true,
                            },
                        }),
                    );
                },
            );

            /* safety sweep: anything in view but still unrevealed plays now */
            const failsafe = setInterval(() => {
                revealTweens.forEach((tween) => {
                    const st = tween.scrollTrigger;

                    if (
                        st &&
                        !tween.isActive() &&
                        tween.progress() === 0 &&
                        st.progress > 0
                    ) {
                        tween.play();
                    }
                });
            }, 3000);
            const stopFailsafe = () => clearInterval(failsafe);
            window.setTimeout(stopFailsafe, 15000);

            root.querySelectorAll<HTMLElement>('[data-parallax]').forEach(
                (el) => {
                    const strength = Number(el.dataset.parallax) || 12;
                    gsap.fromTo(
                        el,
                        { yPercent: -strength },
                        {
                            yPercent: strength,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: el.parentElement ?? el,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: true,
                            },
                        },
                    );
                },
            );

            /* image loads shift layout — recompute trigger positions after load */
            if (document.readyState !== 'complete') {
                window.addEventListener('load', () => ScrollTrigger.refresh(), {
                    once: true,
                });
            }
        },
        { scope },
    );
}
