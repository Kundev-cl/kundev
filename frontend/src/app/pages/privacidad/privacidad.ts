import { Component, inject } from '@angular/core';
import { Analytics } from '../../core/analytics/analytics';

/** Política de privacidad. Si cambia el formulario, el proveedor de envío o la medición, se actualiza aquí. */
@Component({
  selector: 'app-privacidad',
  templateUrl: './privacidad.html',
  styleUrl: './privacidad.scss',
})
export class Privacidad {
  protected readonly analytics = inject(Analytics);
}
