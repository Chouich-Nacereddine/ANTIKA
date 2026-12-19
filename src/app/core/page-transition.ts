import { ActivatedRouteSnapshot, ViewTransitionInfo } from '@angular/router';

/** Soft fade between pages. No fade for filters, menu anchors, or people who reduce motion. */
export function onPageChange({ transition, from, to }: ViewTransitionInfo): void {
  const samePage = path(from) === path(to);
  if (samePage || matchMedia('(prefers-reduced-motion: reduce)').matches) transition.skipTransition();
}

function path(route: ActivatedRouteSnapshot): string {
  return route.pathFromRoot
    .concat(route.firstChild ?? [])
    .flatMap((r) => r.url.map((segment) => segment.path))
    .join('/');
}
