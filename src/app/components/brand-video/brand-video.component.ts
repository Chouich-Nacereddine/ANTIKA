import { Component, ElementRef, OnDestroy, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { I18n } from '../../core/i18n.service';

/** Silent brand film. Loads and plays only when visible; stays paused for people who reduce motion. */
@Component({
  selector: 'app-brand-video',
  templateUrl: './brand-video.component.html',
})
export class BrandVideo implements OnDestroy {
  i18n = inject(I18n);
  playing = signal(false);

  private video = viewChild.required<ElementRef<HTMLVideoElement>>('video');
  private observer?: IntersectionObserver;
  /** Never restart a film that the visitor paused. */
  private pausedByVisitor = false;

  constructor() {
    afterNextRender(() => {
      this.pausedByVisitor = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) this.video().nativeElement.pause();
          else if (!this.pausedByVisitor) this.play();
        },
        { threshold: 0.25 },
      );
      this.observer.observe(this.video().nativeElement);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  toggle(): void {
    this.pausedByVisitor = this.playing();
    if (this.playing()) this.video().nativeElement.pause();
    else this.play();
  }

  private play(): void {
    const video = this.video().nativeElement;
    video.muted = true; // browsers only start silent videos on their own
    video.play().catch(() => { /* the poster stays visible, with the play button */ });
  }
}
