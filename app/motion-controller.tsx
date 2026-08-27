'use client';

import { useEffect } from 'react';

export function MotionController() {
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function setupMotion() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);

      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion) {
        gsap.set('[data-animate]', { clearProps: 'all' });
        return;
      }

      const context = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

        intro
          .from('.site-header', { y: -28, opacity: 0, duration: 0.7 })
          .from('.hero-intro', { y: 22, opacity: 0, duration: 0.65 }, '-=0.35')
          .from('.hero-title-line', { yPercent: 115, rotate: 2, duration: 1.05, stagger: 0.12 }, '-=0.35')
          .from('.hero-lede', { y: 24, opacity: 0, duration: 0.65 }, '-=0.55')
          .from('.hero-actions .button', { y: 18, opacity: 0, duration: 0.55, stagger: 0.09 }, '-=0.42')
          .from('.profile-card', { x: 45, y: 30, rotate: 7, scale: 0.92, opacity: 0, duration: 0.9 }, '-=0.9')
          .from('.hero-rail', { x: -30, opacity: 0, duration: 0.55 }, '-=0.45');

        gsap.to('.proof-track', {
          xPercent: -50,
          duration: 22,
          repeat: -1,
          ease: 'none',
        });

        gsap.to('.profile-card', {
          yPercent: 10,
          rotate: -1.5,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2,
          },
        });

        const navigationLinks = gsap.utils.toArray<HTMLAnchorElement>('.site-header nav a');
        const setActiveNavigation = (href: string) => {
          navigationLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === href;
            link.classList.toggle('is-active', isActive);
            if (isActive) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        };

        ['#work', '#skills', '#about', '#links'].forEach((href) => {
          ScrollTrigger.create({
            trigger: href,
            start: 'top 48%',
            end: 'bottom 48%',
            onEnter: () => setActiveNavigation(href),
            onEnterBack: () => setActiveNavigation(href),
          });
        });

        gsap.utils.toArray<HTMLElement>('.section-heading').forEach((heading) => {
          gsap.from(heading.children, {
            y: 42,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: heading, start: 'top 84%', once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>('.project-card').forEach((card, index) => {
          const visual = card.querySelector('.project-visual');
          const content = card.querySelector('.project-content');

          const projectTimeline = gsap.timeline({
            scrollTrigger: { trigger: card, start: 'top 82%', once: true },
          });

          projectTimeline
            .from(card, { y: 72, opacity: 0, duration: 0.8, ease: 'power3.out' })
            .fromTo(
              visual,
              { scale: 0.94, clipPath: 'inset(0 0 100% 0)' },
              { scale: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power3.inOut' },
              '-=0.55',
            )
            .from(content?.children ?? [], { y: 24, opacity: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out' }, '-=0.45');

          if (visual) {
            gsap.to(visual, {
              yPercent: index === 0 ? 5 : 3,
              ease: 'none',
              scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1.4 },
            });
          }
        });

        gsap.from('.all-projects', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          scrollTrigger: { trigger: '.all-projects', start: 'top 90%', once: true },
        });

        gsap.from('.skill-card', {
          y: 52,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.skills-grid', start: 'top 82%', once: true },
        });

        const aboutTimeline = gsap.timeline({
          scrollTrigger: { trigger: '.about-section', start: 'top 78%', once: true },
        });

        aboutTimeline
          .from('.about-label', { x: -30, opacity: 0, duration: 0.6 })
          .from('.about-copy h2', { y: 55, opacity: 0, duration: 0.85, ease: 'power3.out' }, '-=0.35')
          .from('.about-columns p', { y: 30, opacity: 0, duration: 0.65, stagger: 0.12 }, '-=0.4')
          .from('.about-stats > div', { y: 26, opacity: 0, duration: 0.55, stagger: 0.1 }, '-=0.3');

        gsap.from('.social-link-card', {
          y: 48,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.social-links-grid', start: 'top 82%', once: true },
        });

        const offClockTimeline = gsap.timeline({
          scrollTrigger: { trigger: '.off-clock-section', start: 'top 78%', once: true },
        });

        offClockTimeline
          .from('.off-clock-heading > *', { y: 38, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' })
          .from('.hobby-card', { y: 42, opacity: 0, duration: 0.65, stagger: 0.09, ease: 'power3.out' }, '-=0.35');

        const contactTimeline = gsap.timeline({
          scrollTrigger: { trigger: '.contact-section', start: 'top 75%', once: true },
        });

        contactTimeline
          .from('.contact-inner .section-kicker', { y: 22, opacity: 0, duration: 0.55 })
          .from('.contact-inner h2', { y: 65, opacity: 0, duration: 0.9, ease: 'power3.out' }, '-=0.25')
          .from('.contact-email', { y: 24, opacity: 0, scale: 0.96, duration: 0.6 }, '-=0.4')
          .from('.social-row a', { y: 15, opacity: 0, stagger: 0.08, duration: 0.45 }, '-=0.3');

        gsap.to('.orb-one', { rotate: 70, x: 60, duration: 18, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        gsap.to('.orb-two', { rotate: -60, x: -70, duration: 22, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      });

      cleanup = () => context.revert();
    }

    void setupMotion();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return null;
}
