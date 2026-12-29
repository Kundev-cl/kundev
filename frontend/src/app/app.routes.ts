import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import type { SeoData } from './core/seo/seo';

/** Página de error: la usan `/404` y cualquier dirección que no exista. */
const NO_ENCONTRADA = {
  loadComponent: () => import('./pages/no-encontrada/no-encontrada').then((m) => m.NoEncontrada),
  title: 'Página no encontrada | KunDev',
  data: {
    seo: {
      description: 'La página que busca no existe o cambió de dirección.',
      path: '/404',
      noindex: true
    } satisfies SeoData
  }
};

// La portada va en el paquete inicial; las demás páginas se cargan al entrar
// (`loadComponent`). El prerenderizado las resuelve igual y cada una queda como
// HTML estático; con esto el JavaScript de la portada no arrastra Forms ni los
// estilos de /manifiesto, que pesan en la hidratación de un móvil lento.
// Cada ruta declara su propio título y descripción: `SeoTitleStrategy` los
// aplica al navegar y quedan escritos en el HTML que genera el prerenderizado.
export const routes: Routes = [
  {
    path: '',
    component: Landing,
    title: 'Sitios web, sistemas y mantenimiento en Arica | KunDev',
    data: {
      seo: {
        description:
          'KunDev desarrolla sitios web, tiendas online y sistemas a medida para empresas de Arica y de todo Chile, y ofrece planes mensuales de mantenimiento.',
        path: '/'
      } satisfies SeoData
    }
  },
  {
    path: 'cotizar',
    loadComponent: () => import('./pages/cotizar/cotizar').then((m) => m.Cotizar),
    title: 'Cotizar un sitio web o sistema | KunDev',
    data: {
      seo: {
        description:
          'Cuéntenos si necesita un sitio web, una tienda online, mantenimiento o un sistema a ' +
          'medida. Cotizar no tiene costo y respondemos en menos de 24 horas.',
        path: '/cotizar'
      } satisfies SeoData
    }
  },
  {
    path: 'manifiesto',
    loadComponent: () => import('./pages/manifiesto/manifiesto').then((m) => m.Manifiesto),
    title: 'Misión y visión | KunDev, desarrollo web y software en Arica',
    data: {
      seo: {
        description:
          'La misión y la visión de KunDev, desarrollo web y software a medida en Arica: acercar ' +
          'tecnología de calidad a personas y empresas del norte de Chile.',
        path: '/manifiesto'
      } satisfies SeoData
    }
  },
  {
    path: 'nosotros',
    loadComponent: () => import('./pages/nosotros/nosotros').then((m) => m.Nosotros),
    title: 'Nosotros | Desarrollo web y software en Arica | KunDev',
    data: {
      seo: {
        description:
          'Conozca al equipo de KunDev: cuatro socios en Arica que hacen sitios web, tiendas ' +
          'online y sistemas a medida. Trato directo con quienes lo construyen.',
        path: '/nosotros'
      } satisfies SeoData
    }
  },
  {
    path: 'privacidad',
    loadComponent: () => import('./pages/privacidad/privacidad').then((m) => m.Privacidad),
    title: 'Política de privacidad | KunDev',
    data: {
      seo: {
        description:
          'Qué datos recibe KunDev por su sitio web, para qué los usa, qué servicios participan y ' +
          'cómo pedir que se corrijan o se eliminen.',
        path: '/privacidad'
      } satisfies SeoData
    }
  },
  // `/404` se prerenderiza para que `scripts/pagina-404.mjs` lo copie como `404.html`, el archivo que
  // el servidor entrega con código 404. `**` muestra la misma página al hidratar o navegar.
  { path: '404', ...NO_ENCONTRADA },
  { path: '**', ...NO_ENCONTRADA }
];
