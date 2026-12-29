import { TestBed } from '@angular/core/testing';
import { Analytics } from './analytics';

describe('Analytics', () => {
  beforeEach(() => localStorage.clear());

  it('pregunta la primera vez y no carga nada por su cuenta', () => {
    const analytics = TestBed.inject(Analytics);
    expect(analytics.iniciar()).toBe(true);
    expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull();
  });

  it('recuerda la respuesta y no vuelve a preguntar', () => {
    const analytics = TestBed.inject(Analytics);
    analytics.preguntar();
    analytics.responder('no');
    expect(analytics.preguntando()).toBe(false);
    expect(analytics.iniciar()).toBe(false);
  });

  it('fuera de kundev.cl no mide aunque se acepte', () => {
    TestBed.inject(Analytics).responder('si');
    expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull();
  });
});
