import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="nf-wrap">
      <div class="container nf-inner">
        <span class="nf-code">404</span>
        <p class="eyebrow eyebrow--light">SAYFA BULUNAMADI</p>
        <h1>Aradığınız sayfa <em>mevcut değil.</em></h1>
        <p class="nf-desc">
          Girdiğiniz bağlantı kaldırılmış, taşınmış veya hatalı yazılmış olabilir. Ana sayfaya dönerek
          ürün koleksiyonlarımızı incelemeye devam edebilirsiniz.
        </p>
        <div class="nf-actions">
          <a routerLink="/" class="btn btn-gold">Ana Sayfaya Dön</a>
          <a routerLink="/urunler" class="btn btn-outline-white">Ürün Kataloğu</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .nf-wrap {
      min-height: 82vh;
      padding-top: calc(var(--header-height) + 4rem);
      padding-bottom: 5rem;
      background: var(--grad-navy-rich);
      color: #ffffff;
      display: flex;
      align-items: center;
      text-align: center;
    }
    .nf-inner {
      max-width: 680px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .nf-code {
      font-family: var(--font-display);
      font-size: clamp(6rem, 14vw, 10rem);
      font-weight: 700;
      line-height: 0.9;
      background: var(--grad-gold);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 1rem;
    }
    h1 {
      font-family: var(--font-display);
      font-size: clamp(2.2rem, 4.4vw, 3.4rem);
      margin: 0 0 1rem;
      em { color: var(--gold-light); font-style: italic; }
    }
    .nf-desc {
      color: var(--text-on-dark-muted);
      margin: 0 0 2rem;
      max-width: 50ch;
    }
    .nf-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.9rem;
    }
  `],
})
export class NotFoundComponent {}
