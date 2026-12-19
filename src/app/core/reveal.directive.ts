import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';

/** One observer for the whole site, so that cards arriving together can follow each other. */
let observer: IntersectionObserver | undefined;

function sharedObserver(): IntersectionObserver {
  return (observer ??= new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const entry of entries) {
        // Also show what a fast scroll or a link has already jumped past.
        const passed = entry.boundingClientRect.bottom < 0;
        if (!entry.isIntersecting && !passed) continue;
        const el = entry.target as HTMLElement;
        observer!.unobserve(el);
        el.style.transitionDelay = `${passed ? 0 : Math.min(order++, 5) * 80}ms`;
        el.classList.add('reveal--in');
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  ));
}

/**
 * Fades the element in when it scrolls into view. The element is only hidden if it starts below the
 * screen, so the page stays complete without JavaScript and for people who reduce motion.
 */
@Directive({ selector: '[appReveal]' })
export class Reveal implements OnDestroy {
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (this.el.getBoundingClientRect().top < window.innerHeight) return;
      this.el.classList.add('reveal');
      sharedObserver().observe(this.el);
    });
  }

  ngOnDestroy(): void {
    observer?.unobserve(this.el);
  }
}
