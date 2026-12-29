import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

const GA_ID = 'G-F3B8L0FHGW';
const CLAVE = 'kundev-analitica';

type Eleccion = 'si' | 'no';

/**
 * Google Analytics solo con permiso: no se carga ni deja cookies hasta que la persona acepta.
 * Se carga únicamente en kundev.cl, para no mezclar las visitas del sitio de prueba con las reales.
 * Todos los métodos se llaman desde el navegador.
 */
@Injectable({ providedIn: 'root' })
export class Analytics {
  private readonly document = inject(DOCUMENT);
  private cargado = false;

  /** `true` mientras el aviso está abierto. */
  readonly preguntando = signal(false);

  /** Aplica la respuesta guardada. Devuelve `true` si todavía hay que preguntar. */
  iniciar(): boolean {
    const eleccion = this.leer();
    if (eleccion === 'si') {
      this.cargar();
    }
    return eleccion === null;
  }

  responder(eleccion: Eleccion): void {
    try {
      localStorage.setItem(CLAVE, eleccion);
    } catch {
      // Sin almacenamiento (navegación privada estricta) la respuesta vale solo para esta visita.
    }
    this.preguntando.set(false);
    if (eleccion === 'si') {
      this.cargar();
    } else {
      this.detener();
    }
  }

  /** Muestra el aviso. También sirve para cambiar la respuesta desde la política de privacidad. */
  preguntar(): void {
    this.preguntando.set(true);
  }

  private leer(): Eleccion | null {
    try {
      const valor = localStorage.getItem(CLAVE);
      return valor === 'si' || valor === 'no' ? valor : null;
    } catch {
      return null;
    }
  }

  private get ventana(): Record<string, unknown> {
    return this.document.defaultView as unknown as Record<string, unknown>;
  }

  private cargar(): void {
    if (!/(^|\.)kundev\.cl$/.test(this.document.location.hostname)) {
      return;
    }
    this.ventana[`ga-disable-${GA_ID}`] = false;
    if (this.cargado) {
      return;
    }
    this.cargado = true;

    const cola: unknown[] = [];
    this.ventana['dataLayer'] = cola;
    // gtag.js espera el objeto `arguments`, no un arreglo.
    const gtag: (...datos: unknown[]) => void = function () {
      // eslint-disable-next-line prefer-rest-params
      cola.push(arguments);
    };
    this.ventana['gtag'] = gtag;
    gtag('js', new Date());
    gtag('config', GA_ID);

    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    this.document.head.appendChild(script);
  }

  /** Deja de medir y borra las cookies `_ga` de una aceptación anterior. */
  private detener(): void {
    this.ventana[`ga-disable-${GA_ID}`] = true;
    for (const cookie of this.document.cookie.split(';')) {
      const nombre = cookie.split('=')[0].trim();
      if (nombre.startsWith('_ga')) {
        this.document.cookie = `${nombre}=; Max-Age=0; path=/; domain=.kundev.cl`;
        this.document.cookie = `${nombre}=; Max-Age=0; path=/`;
      }
    }
  }
}
