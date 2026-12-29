import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Página de error 404. */
@Component({
  selector: 'app-no-encontrada',
  imports: [RouterLink],
  template: `
    <main class="missing">
      <div class="container">
        <h1 class="section-title">No encontramos esta página</h1>
        <p>La dirección no existe o cambió. Puede volver al inicio o contarnos qué necesita.</p>
        <div class="missing-actions">
          <a routerLink="/" class="btn-primary">Ir al inicio</a>
          <a routerLink="/cotizar" class="btn-secondary">Cotizar</a>
        </div>
      </div>
    </main>
  `,
  styleUrl: './no-encontrada.scss',
})
export class NoEncontrada {}
