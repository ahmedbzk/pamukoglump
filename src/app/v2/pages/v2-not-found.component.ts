import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-v2-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="v2nf">
      <div class="v2nf-inner">
        <span class="v2nf-code">404</span>
        <span class="v2nf-tag">SAYFA BULUNAMADI</span>
        <h1>Aradığınız sayfaya <em>ulaşılamadı.</em></h1>
        <p>
          Bağlantı adresi değişmiş veya yanlış yazılmış olabilir. Ana sayfaya dönerek tüm koleksiyonlarımızı inceleyebilirsiniz.
        </p>
        <div class="v2nf-actions">
          <a routerLink="/v2" class="b-gold">Ana Sayfaya Dön</a>
          <a routerLink="/v2/urunler" class="b-ghost">Ürünleri İncele</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .v2nf {
      min-height: 82vh;
      padding: 180px 1.5rem 5rem;
      background: linear-gradient(135deg, #240a13 0%, #4b182a 55%, #151215 100%);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
    }
    .v2nf-inner { max-width: 640px; }
    .v2nf-code {
      display: block;
      font-family: var(--font-display);
      font-size: clamp(6rem, 14vw, 10rem);
      font-weight: 700;
      line-height: 0.9;
      color: #f4dca8;
      margin-bottom: 0.85rem;
    }
    .v2nf-tag {
      display: inline-block;
      font-size: 0.76rem;
      font-weight: 700;
      letter-spacing: 0.22em;
      color: #d4a662;
      margin-bottom: 0.75rem;
    }
    h1 {
      font-family: var(--font-display);
      font-size: clamp(2.2rem, 4.4vw, 3.3rem);
      margin: 0 0 1rem;
      em { color: #f4dca8; font-style: italic; }
    }
    p { color: rgba(250, 248, 245, 0.78); margin: 0 0 2rem; }
    .v2nf-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.9rem; }
    .b-gold {
      padding: 0.85rem 1.75rem;
      border-radius: 999px;
      background: linear-gradient(135deg, #c48d3a, #e6be78);
      color: #151215;
      font-weight: 700;
      font-size: 0.9rem;
    }
    .b-ghost {
      padding: 0.85rem 1.75rem;
      border-radius: 999px;
      border: 1.5px solid rgba(244, 220, 168, 0.45);
      color: #ffffff;
      font-weight: 600;
      font-size: 0.9rem;
    }
  `],
})
export class V2NotFoundComponent {}
