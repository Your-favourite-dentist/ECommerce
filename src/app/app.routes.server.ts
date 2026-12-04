import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'shop/:id/:slug', renderMode: RenderMode.Client },
  { path: 'brands/:id', renderMode: RenderMode.Client },
  { path: 'categories/:id', renderMode: RenderMode.Client },
  { path: 'checkout/:id', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender }
];