import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { STATS } from '../../data/site-data';

@Component({
  selector: 'app-v2-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="v2a-banner">
      <div class="v2a-wrap">
        <nav class="v2a-crumb"><a routerLink="/v2">Ana Sayfa</a><span>/</span><span>Kurumsal</span></nav>
        <h1>Güvenle başlayan,<br /><em>kaliteyle büyüyen</em> hikaye.</h1>
        <p>15 yılı aşkın tekstil tecrübemizle kadın, erkek ve çocuk iç giyim ile kot pantolon üretiminde markaların çözüm ortağıyız.</p>
      </div>
    </section>

    <section class="v2a-body">
      <div class="v2a-wrap">
        <div class="v2a-stats">
          <div *ngFor="let s of stats">
            <strong>{{ s.value }}</strong>
            <span>{{ s.label }}</span>
          </div>
        </div>

        <div class="v2a-story">
          <img src="assets/images/sewing.png" alt="Pamukoğlu dikiş kalitesi" />
          <div>
            <span class="v2a-tag">BİZ KİMİZ?</span>
            <h2>Her ilmekte özen, <em>her üründe konfor.</em></h2>
            <p>
              Pamukoğlu Tekstil, ürün geliştirmeden kumaş seçimine, kalıptan seri dikime ve son kalite
              kontrole kadar tüm aşamaları kendi tesisinde yöneten entegre bir üretim ortağıdır.
            </p>
            <p>
              Stoklu toptan koleksiyonlarımızın yanında markanıza özel dokuma etiket, lastik baskı ve
              ambalaj seçenekleriyle esnek üretim çözümleri sunuyoruz.
            </p>
            <div class="v2a-btns">
              <a routerLink="/v2/uretim" class="b-main">Üretim &amp; Kalite →</a>
              <a routerLink="/v2/urunler" class="b-line">Ürün Kataloğu</a>
            </div>
          </div>
        </div>

        <div class="v2a-mv">
          <article>
            <span>01 · MİSYON</span>
            <h3>Markalara değer katan güvenilir üretim.</h3>
            <p>Doğal pamuk, rahat kalıp ve titiz işçilikle iş ortaklarımıza sürdürülebilir tedarik güvencesi sunmak.</p>
          </article>
          <article>
            <span>02 · VİZYON</span>
            <h3>Yurt içi ve yurt dışında öncü çözüm ortağı.</h3>
            <p>Modern üretim teknolojisi, sorumlu kaynak kullanımı ve şeffaf iletişimle uzun vadeli iş birlikleri kurmak.</p>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .v2a-wrap { width: min(1300px, calc(100% - 2.5rem)); margin-inline: auto; }
    .v2a-banner {
      position: relative;
      overflow: hidden;
      padding-top: 170px;
      padding-bottom: 3.75rem;
      background-color: #240a13;
      background-image:
        radial-gradient(circle at 86% 48%, rgba(212, 166, 98, 0.22), transparent 42%),
        repeating-linear-gradient(45deg, rgba(244, 220, 168, 0.035) 0 1px, transparent 1px 24px),
        repeating-linear-gradient(-45deg, rgba(244, 220, 168, 0.035) 0 1px, transparent 1px 24px),
        linear-gradient(135deg, #2a0d17 0%, #4b182a 60%, #191317 100%);
      color: #ffffff;
      border-bottom: 3px solid #d4a662;
      &::before {
        content: '';
        position: absolute;
        right: -50px;
        top: 52%;
        transform: translateY(-45%);
        width: 430px;
        height: 430px;
        border-radius: 50%;
        border: 1.5px solid rgba(244, 220, 168, 0.22);
        box-shadow:
          inset 0 0 0 42px rgba(244, 220, 168, 0.03),
          inset 0 0 0 43px rgba(244, 220, 168, 0.16),
          inset 0 0 0 96px rgba(244, 220, 168, 0.02),
          inset 0 0 0 97px rgba(244, 220, 168, 0.12);
        pointer-events: none;
      }
      .v2a-wrap { position: relative; z-index: 2; }
      h1 { font-family: var(--font-display); font-size: clamp(2.5rem, 4.6vw, 3.8rem); margin: 0 0 0.75rem; em { color: #f4dca8; font-style: italic; } }
      p { margin: 0; color: rgba(250,248,245,0.8); max-width: 60ch; }
    }
    .v2a-crumb { display: flex; gap: 0.5rem; font-size: 0.84rem; color: rgba(250,248,245,0.72); margin-bottom: 1rem; a:hover { color: #f4dca8; } }
    .v2a-body { padding-block: 4rem 5.5rem; background: #faf8f5; }
    .v2a-stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.2rem;
      margin-bottom: 3.5rem;
      div { background: #ffffff; border: 1px solid rgba(28,23,26,0.09); border-radius: 16px; padding: 1.5rem; text-align: center; strong { display: block; font-family: var(--font-display); font-size: 2.3rem; color: #4b182a; line-height: 1; } span { font-size: 0.84rem; color: #645a60; } }
    }
    .v2a-story {
      display: grid;
      grid-template-columns: 0.95fr 1.05fr;
      gap: 3rem;
      align-items: center;
      margin-bottom: 3.5rem;
      img { border-radius: 22px; width: 100%; aspect-ratio: 4/3; object-fit: cover; box-shadow: 0 20px 44px rgba(21,18,21,0.12); }
      h2 { font-family: var(--font-display); font-size: clamp(2rem, 3.5vw, 3rem); margin: 0.4rem 0 1rem; em { color: #6d243d; font-style: italic; } }
      p { color: #645a60; margin: 0 0 1rem; }
    }
    .v2a-tag { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.18em; color: #6d243d; }
    .v2a-btns { display: flex; gap: 1rem; margin-top: 1.5rem; flex-wrap: wrap; align-items: center; }
    .b-main { padding: 0.82rem 1.65rem; border-radius: 999px; background: #4b182a; color: #ffffff; font-weight: 600; font-size: 0.9rem; }
    .b-line { font-weight: 700; color: #4b182a; border-bottom: 1.5px solid #4b182a; }
    .v2a-mv {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      article {
        background: #ffffff;
        border: 1px solid rgba(28,23,26,0.09);
        border-radius: 20px;
        padding: 2.2rem;
        span { font-size: 0.76rem; font-weight: 700; letter-spacing: 0.16em; color: #9c6e2c; }
        h3 { font-family: var(--font-display); font-size: 1.8rem; margin: 0.45rem 0 0.75rem; }
        p { margin: 0; color: #645a60; }
      }
    }
    @media (max-width: 900px) { .v2a-stats { grid-template-columns: repeat(2, 1fr); } .v2a-story, .v2a-mv { grid-template-columns: 1fr; } }
  `],
})
export class V2AboutComponent {
  stats = STATS;
}
