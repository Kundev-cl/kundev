import { Component, DestroyRef, afterNextRender, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { Analytics } from './analytics';

/** Cuánto hay que bajar (px) para que aparezca el aviso: antes taparía el botón Cotizar en el celular. */
const BAJADA_MINIMA = 400;

/**
 * Aviso de medición. Aparece solo en el navegador, si todavía no hay respuesta y después de bajar un
 * poco por la página. En Cotizar no se muestra, para no tapar el formulario.
 */
@Component({
  selector: 'app-analytics-notice',
  imports: [RouterLink],
  template: `
    @if (visible()) {
      <section class="notice" aria-label="Permiso para medir visitas">
        <p>
          ¿Nos permite usar cookies de Google Analytics para saber qué páginas se visitan?
          <a routerLink="/privacidad">Política de privacidad</a>
        </p>
        <div class="notice-actions">
          <button type="button" (click)="analytics.responder('no')">No, gracias</button>
          <button type="button" (click)="analytics.responder('si')">Sí, permitir</button>
        </div>
      </section>
    }
  `,
  styleUrl: './analytics-notice.scss',
})
export class AnalyticsNotice {
  protected readonly analytics = inject(Analytics);
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: '' },
  );

  protected readonly visible = computed(
    () => this.analytics.preguntando() && !this.url().startsWith('/cotizar'),
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!this.analytics.iniciar()) {
        return;
      }
      const alBajar = () => {
        if (window.scrollY > BAJADA_MINIMA) {
          window.removeEventListener('scroll', alBajar);
          this.analytics.preguntar();
        }
      };
      window.addEventListener('scroll', alBajar, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', alBajar));
    });
  }
}
