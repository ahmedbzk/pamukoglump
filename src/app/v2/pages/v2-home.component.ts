import {
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PRODUCTS, STATS } from '../../data/site-data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-v2-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  template: `
    <!-- VELVET BURGUNDY & CHARCOAL HERO SLIDER -->
    <section class="v2h-hero">
      <div
        class="v2h-bg"
        *ngFor="let s of slides; let i = index"
        [class.active]="i === activeSlide"
        [style.backgroundImage]="'url(' + s.image + ')'"
      ></div>
      <div class="v2h-overlay"></div>

      <div class="v2h-wrap v2h-hero-grid">
        <div class="v2h-copy">
          <span class="v2h-kicker">{{ slides[activeSlide].kicker }}</span>
          <h1>
            {{ slides[activeSlide].line1 }}<br />
            <em>{{ slides[activeSlide].italic }}</em>
          </h1>
          <p>{{ slides[activeSlide].desc }}</p>

          <div class="v2h-actions">
            <a
              [routerLink]="slides[activeSlide].route"
              [queryParams]="slides[activeSlide].query || null"
              class="v2h-btn v2h-btn--gold"
            >
              {{ slides[activeSlide].cta }} →
            </a>
            <a routerLink="/v2/kurumsal" class="v2h-btn v2h-btn--ghost">
              Kurumsal Hikaye
            </a>
          </div>
        </div>

        <!-- Right Interactive Slide Selector Cards -->
        <div class="v2h-thumbs">
          <button
            *ngFor="let s of slides; let i = index"
            type="button"
            class="v2h-thumb"
            [class.active]="i === activeSlide"
            (click)="selectSlide(i)"
          >
            <img [src]="s.image" [alt]="s.kicker" />
            <div>
              <span>0{{ i + 1 }}</span>
              <strong>{{ s.shortTitle }}</strong>
            </div>
          </button>
        </div>
      </div>

      <!-- Visible Marquee at Bottom of Hero -->
      <div class="v2h-marquee" aria-hidden="true">
        <div class="v2h-m-track">
          <div class="v2h-m-group" *ngFor="let r of [1, 2]">
            <span *ngFor="let m of marquee">{{ m }} <i>◆</i></span>
          </div>
        </div>
      </div>
    </section>

    <!-- BRAND MANIFESTO -->
    <section class="v2h-manifesto" appReveal>
      <div class="v2h-wrap v2h-man-inner">
        <span class="v2h-eyebrow">MARKA SÖZÜMÜZ</span>
        <blockquote>
          “Kalite bir tesadüf değil; doğru pamuğun, <em>sabırlı ustalığın</em> ve markalara duyulan güvenin eseridir.”
        </blockquote>
        <p class="v2h-man-sub">Pamukoğlu Tekstil · Sultangazi, İstanbul</p>
      </div>
    </section>

    <!-- CATEGORY PORTALS (NAVIGATE TO /v2/urunler?kategori=...) -->
    <section class="v2h-cats" appReveal>
      <div class="v2h-wrap">
        <div class="v2h-head">
          <div>
            <span class="v2h-eyebrow">KOLEKSİYONLAR</span>
            <h2>Ürün Gruplarımızı <em>Keşfedin</em></h2>
          </div>
          <a routerLink="/v2/urunler" class="v2h-link-btn">Tüm Ürünler (40) →</a>
        </div>

        <div class="v2h-cat-grid">
          <a
            *ngFor="let c of categories"
            routerLink="/v2/urunler"
            [queryParams]="{ kategori: c.id }"
            class="v2h-cat-card"
          >
            <div class="v2h-cat-img">
              <img [src]="c.image" [alt]="c.title" loading="lazy" />
              <span class="v2h-cat-count">{{ c.count }} Model</span>
            </div>
            <div class="v2h-cat-body">
              <h3>{{ c.title }}</h3>
              <p>{{ c.note }}</p>
              <span class="v2h-go">Ürünleri Gör →</span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- HORIZONTAL PRODUCT SLIDER WITH LEFT/RIGHT ARROWS -->
    <section class="v2h-slider-sec" appReveal>
      <div class="v2h-wrap">
        <div class="v2h-head">
          <div>
            <span class="v2h-eyebrow v2h-eyebrow--light">SEÇKİN MODELLER</span>
            <h2 class="light">Katalogdan <em>Öne Çıkanlar</em></h2>
          </div>
          <a routerLink="/v2/urunler" class="v2h-btn v2h-btn--gold v2h-btn--sm">Kataloğa Git →</a>
        </div>

        <div class="v2h-carousel-box">
          <button type="button" class="v2h-arrow v2h-arrow--left" (click)="scrollTrack('left')" aria-label="Önceki">
            ‹
          </button>

          <div class="v2h-track" #track>
            <a
              *ngFor="let p of featured"
              routerLink="/v2/urunler"
              [queryParams]="{ kategori: p.category }"
              class="v2h-slide-card"
            >
              <div class="v2h-sc-media">
                <img [src]="p.image" [alt]="p.name" loading="lazy" />
                <span class="v2h-sc-code">Kod: {{ p.code }}</span>
              </div>
              <div class="v2h-sc-body">
                <span>{{ p.categoryLabel }}</span>
                <h3>{{ p.name }}</h3>
                <small>{{ p.sizes }}</small>
              </div>
            </a>
          </div>

          <button type="button" class="v2h-arrow v2h-arrow--right" (click)="scrollTrack('right')" aria-label="Sonraki">
            ›
          </button>
        </div>
      </div>
    </section>

    <!-- INTERACTIVE B2B ADVANTAGES (ANIMATED HOVER CARDS) -->
    <section class="v2h-pillars-sec" appReveal>
      <div class="v2h-wrap">
        <div class="v2h-head">
          <div>
            <span class="v2h-eyebrow">NEDEN PAMUKOĞLU?</span>
            <h2>Markalara Değer Katan <em>Dört Temel Güç</em></h2>
          </div>
          <a routerLink="/v2/kurumsal" class="v2h-link-btn">Kurumsal Profil →</a>
        </div>

        <div class="v2h-pillars-grid">
          <article class="v2h-pillar-card" *ngFor="let item of pillars">
            <span class="p-num">{{ item.num }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <span class="p-line"></span>
          </article>
        </div>
      </div>
    </section>

    <!-- PRODUCTION & CAPACITY TEASER -->
    <section class="v2h-prod-teaser" appReveal>
      <div class="v2h-wrap v2h-pt-grid">
        <div class="v2h-pt-photo">
          <img src="assets/images/factory.png" alt="Pamukoğlu Üretim Tesisi" loading="lazy" />
        </div>
        <div class="v2h-pt-copy">
          <span class="v2h-eyebrow">ÜRETİM &amp; KALİTE</span>
          <h2>Modern Makine Parkuru,<br /><em>Yüksek Kapasite</em></h2>
          <p>
            Model geliştirmeden kalıp ve numuneye, dikimden kalite kontrole kadar tüm süreçleri kendi
            tesisimizde yönetiyoruz.
          </p>
          <div class="v2h-stats">
            <div *ngFor="let s of stats">
              <strong>{{ s.value }}</strong>
              <span>{{ s.label }}</span>
            </div>
          </div>
          <div class="v2h-pt-actions">
            <a routerLink="/v2/uretim" class="v2h-btn v2h-btn--burgundy">Üretim &amp; Kumaş Detayları →</a>
            <a routerLink="/v2/iletisim" class="v2h-link-btn">İletişim</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .v2h-wrap { width: min(1300px, calc(100% - 2.5rem)); margin-inline: auto; }
    .v2h-hero {
      position: relative;
      min-height: 100vh;
      padding-top: 152px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: #141013;
      color: #ffffff;
      overflow: hidden;
    }
    .v2h-bg {
      position: absolute;
      inset: 0;
      background-size: cover;
      background-position: center;
      opacity: 0;
      transform: scale(1.08);
      transition: opacity 1s ease, transform 6.5s ease;
      &.active { opacity: 0.44; transform: scale(1); }
    }
    .v2h-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(125deg, rgba(42, 13, 23, 0.9) 0%, rgba(21, 18, 21, 0.72) 55%, rgba(21, 18, 21, 0.45) 100%);
    }
    .v2h-hero-grid {
      position: relative;
      z-index: 2;
      flex: 1;
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 3rem;
      align-items: center;
      padding-block: 2.5rem 3rem;
    }
    .v2h-kicker {
      display: inline-block;
      padding: 0.36rem 1rem;
      border-radius: 999px;
      background: rgba(212, 166, 98, 0.16);
      border: 1px solid rgba(212, 166, 98, 0.4);
      color: #f4dca8;
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.18em;
      margin-bottom: 1.25rem;
    }
    .v2h-copy h1 {
      font-family: var(--font-display);
      font-size: clamp(3rem, 5.8vw, 5.1rem);
      font-weight: 600;
      line-height: 1.03;
      margin: 0 0 1.25rem;
      animation: v2FadeUp 0.7s ease both;
      em { color: #f4dca8; font-style: italic; }
    }
    @keyframes v2FadeUp {
      from { opacity: 0; transform: translateY(18px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .v2h-copy p {
      font-size: 1.06rem;
      color: rgba(250, 248, 245, 0.82);
      max-width: 54ch;
      margin: 0 0 2rem;
    }
    .v2h-actions { display: flex; flex-wrap: wrap; gap: 0.85rem; }
    .v2h-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.88rem 1.8rem;
      border-radius: 999px;
      font-size: 0.9rem;
      font-weight: 600;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
      &:hover { transform: translateY(-2px); }
      &--gold { background: linear-gradient(135deg, #c48d3a, #e6be78); color: #1a1215; }
      &--burgundy { background: linear-gradient(135deg, #4b182a, #6d243d); color: #ffffff; }
      &--ghost { border: 1.5px solid rgba(244, 220, 168, 0.45); color: #ffffff; background: rgba(255,255,255,0.06); }
      &--sm { padding: 0.62rem 1.3rem; font-size: 0.84rem; }
    }
    .v2h-thumbs { display: flex; flex-direction: column; gap: 0.85rem; }
    .v2h-thumb {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.7rem;
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(10px);
      color: #ffffff;
      text-align: left;
      transition: all 0.25s ease;
      img { width: 68px; height: 54px; border-radius: 10px; object-fit: cover; flex-shrink: 0; }
      span { display: block; font-size: 0.72rem; color: #f4dca8; font-weight: 700; }
      strong { font-size: 0.94rem; }
      &.active, &:hover { background: rgba(75, 24, 42, 0.72); border-color: #d4a662; transform: translateX(-4px); }
    }
    .v2h-marquee {
      position: relative;
      z-index: 3;
      background: rgba(42, 13, 23, 0.92);
      border-top: 1px solid rgba(212, 166, 98, 0.35);
      overflow: hidden;
      padding-block: 0.95rem;
    }
    .v2h-m-track { display: flex; width: max-content; animation: v2marq 32s linear infinite; }
    .v2h-m-group {
      display: flex;
      gap: 2rem;
      padding-right: 2rem;
      span { font-size: 0.78rem; font-weight: 600; letter-spacing: 0.2em; color: #f4dca8; white-space: nowrap; display: inline-flex; gap: 2rem; i { font-style: normal; color: #d4a662; } }
    }
    @keyframes v2marq { from { transform: translateX(0); } to { transform: translateX(-50%); } }

    .v2h-eyebrow {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #6d243d;
      margin-bottom: 0.75rem;
      &--light { color: #f4dca8; }
    }
    .v2h-manifesto { padding-block: 5.5rem; background: #faf8f5; text-align: center; }
    .v2h-man-inner { max-width: 920px; }
    blockquote {
      font-family: var(--font-display);
      font-size: clamp(2rem, 3.8vw, 3.2rem);
      font-weight: 500;
      line-height: 1.24;
      color: #1c171a;
      margin: 0 0 1.25rem;
      em { color: #6d243d; font-style: italic; }
    }
    .v2h-man-sub { font-size: 0.86rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #7a6d74; margin: 0; }

    .v2h-cats { padding-block: 5rem; background: #ffffff; border-top: 1px solid rgba(28,23,26,0.08); }
    .v2h-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1.5rem;
      flex-wrap: wrap;
      margin-bottom: 2.25rem;
      h2 { font-family: var(--font-display); font-size: clamp(2.1rem, 3.8vw, 3.2rem); margin: 0; color: #1c171a; em { color: #6d243d; font-style: italic; } &.light { color: #ffffff; em { color: #f4dca8; } } }
    }
    .v2h-link-btn { font-weight: 700; font-size: 0.9rem; color: #4b182a; border-bottom: 1.5px solid #4b182a; padding-bottom: 2px; }
    .v2h-cat-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 1.2rem; }
    .v2h-cat-card {
      background: #faf8f5;
      border: 1px solid rgba(28,23,26,0.1);
      border-radius: 18px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
      &:hover { transform: translateY(-6px); box-shadow: 0 20px 44px rgba(42,13,23,0.12); border-color: #6d243d; }
    }
    .v2h-cat-img {
      position: relative;
      aspect-ratio: 4 / 4.2;
      overflow: hidden;
      img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
    }
    .v2h-cat-count {
      position: absolute;
      top: 0.65rem;
      right: 0.65rem;
      padding: 0.22rem 0.65rem;
      border-radius: 999px;
      background: #4b182a;
      color: #f4dca8;
      font-size: 0.7rem;
      font-weight: 700;
    }
    .v2h-cat-body {
      padding: 1.1rem;
      display: flex;
      flex-direction: column;
      flex: 1;
      h3 { font-family: var(--font-display); font-size: 1.45rem; margin: 0 0 0.3rem; color: #1c171a; }
      p { font-size: 0.8rem; color: #645a60; margin: 0 0 0.85rem; flex: 1; }
      .v2h-go { font-size: 0.8rem; font-weight: 700; color: #4b182a; }
    }

    .v2h-slider-sec {
      padding-block: 5.5rem;
      background: linear-gradient(135deg, #210a12 0%, #3d1522 55%, #191317 100%);
      color: #ffffff;
    }
    .v2h-carousel-box { position: relative; }
    .v2h-arrow {
      position: absolute;
      top: 42%;
      transform: translateY(-50%);
      z-index: 6;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: 1.5px solid rgba(212, 166, 98, 0.55);
      background: rgba(21, 18, 21, 0.9);
      color: #f4dca8;
      font-size: 1.8rem;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 12px 26px rgba(0,0,0,0.35);
      transition: all 0.25s ease;
      &:hover { background: #d4a662; color: #151215; }
      &--left { left: -20px; }
      &--right { right: -20px; }
    }
    .v2h-track {
      display: flex;
      gap: 1.25rem;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      padding-bottom: 0.75rem;
      scrollbar-width: thin;
      scrollbar-color: #d4a662 transparent;
    }
    .v2h-slide-card {
      flex: 0 0 280px;
      scroll-snap-align: start;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(244, 220, 168, 0.2);
      border-radius: 16px;
      overflow: hidden;
      transition: transform 0.25s ease, border-color 0.25s ease;
      &:hover { transform: translateY(-5px); border-color: #d4a662; }
    }
    .v2h-sc-media {
      position: relative;
      aspect-ratio: 4 / 4.3;
      overflow: hidden;
      img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
    }
    .v2h-sc-code {
      position: absolute;
      bottom: 0.6rem;
      left: 0.6rem;
      padding: 0.22rem 0.6rem;
      border-radius: 6px;
      background: rgba(21, 18, 21, 0.9);
      color: #f4dca8;
      font-size: 0.7rem;
      font-weight: 700;
    }
    .v2h-sc-body {
      padding: 1rem;
      span { font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; color: #f4dca8; }
      h3 { font-size: 0.94rem; margin: 0.25rem 0 0.35rem; color: #ffffff; }
      small { font-size: 0.75rem; color: rgba(255,255,255,0.68); }
    }

    .v2h-pillars-sec {
      padding-block: 5rem;
      background: linear-gradient(180deg, #f2ece4 0%, #faf8f5 100%);
      border-top: 1px solid rgba(28, 23, 26, 0.08);
    }
    .v2h-pillars-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.3rem;
    }
    .v2h-pillar-card {
      position: relative;
      padding: 2rem 1.65rem;
      border-radius: 20px;
      background: #ffffff;
      border: 1px solid rgba(28, 23, 26, 0.09);
      overflow: hidden;
      transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s ease, border-color 0.32s ease;
      .p-num { font-family: var(--font-display); font-size: 2.3rem; font-weight: 700; color: #6d243d; line-height: 1; display: block; margin-bottom: 0.75rem; }
      h3 { font-size: 1.08rem; margin: 0 0 0.55rem; color: #1c171a; }
      p { margin: 0; font-size: 0.88rem; color: #645a60; }
      .p-line { position: absolute; left: 0; right: 0; bottom: 0; height: 3.5px; background: linear-gradient(90deg, #4b182a, #d4a662); transform: scaleX(0); transform-origin: left; transition: transform 0.35s ease; }
      &:hover {
        transform: translateY(-7px);
        box-shadow: 0 22px 46px rgba(42, 13, 23, 0.14);
        border-color: #d4a662;
        .p-line { transform: scaleX(1); }
      }
    }

    .v2h-prod-teaser { padding-block: 5.5rem; background: #ffffff; }
    .v2h-pt-grid { display: grid; grid-template-columns: 0.95fr 1.05fr; gap: 3.25rem; align-items: center; }
    .v2h-pt-photo { border-radius: 22px; overflow: hidden; box-shadow: 0 22px 48px rgba(21,18,21,0.14); img { width: 100%; aspect-ratio: 4/3; object-fit: cover; } }
    .v2h-pt-copy h2 { font-family: var(--font-display); font-size: clamp(2.2rem, 3.8vw, 3.2rem); margin: 0 0 1rem; em { color: #6d243d; font-style: italic; } }
    .v2h-pt-copy p { color: #645a60; margin: 0 0 1.75rem; }
    .v2h-stats {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.9rem;
      margin-bottom: 1.75rem;
      div {
        padding: 1rem 1.15rem;
        border-radius: 14px;
        background: #ffffff;
        border: 1px solid rgba(28,23,26,0.08);
        strong { display: block; font-family: var(--font-display); font-size: 2rem; color: #4b182a; line-height: 1; }
        span { font-size: 0.8rem; color: #645a60; }
      }
    }
    .v2h-pt-actions { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }

    @media (max-width: 1120px) {
      .v2h-cat-grid { grid-template-columns: repeat(3, 1fr); }
      .v2h-arrow--left { left: 8px; }
      .v2h-arrow--right { right: 8px; }
    }
    @media (max-width: 900px) {
      .v2h-hero-grid, .v2h-pt-grid { grid-template-columns: 1fr; }
      .v2h-cat-grid, .v2h-pillars-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 560px) {
      .v2h-cat-grid, .v2h-pillars-grid { grid-template-columns: 1fr; }
      .v2h-hero { padding-top: 132px; }
      .v2h-arrow { width: 38px; height: 38px; font-size: 1.4rem; }
      .v2h-slide-card { flex: 0 0 245px; }
    }
  `],
})
export class V2HomeComponent implements OnInit, OnDestroy {
  @ViewChild('track') track?: ElementRef<HTMLDivElement>;
  stats = STATS;
  activeSlide = 0;
  private timer: ReturnType<typeof setInterval> | null = null;

  slides = [
    {
      kicker: 'PAMUKOĞLU TEKSTİL · İSTANBUL',
      shortTitle: 'Doğal Pamuk İç Giyim',
      line1: 'Zamansız Zarafet,',
      italic: 'Doğal Pamuk Konforu.',
      desc: 'Kadın, erkek ve çocuk iç giyiminde yüksek nefes alabilirlik, hassas dikiş işçiliği ve markalara özel üretim gücü.',
      image: 'assets/images/hero.png',
      cta: 'Ürünleri Keşfet',
      route: '/v2/urunler',
    },
    {
      kicker: 'AYLIK 500.000+ ADET KAPASİTE',
      shortTitle: 'Modern Üretim Tesisi',
      line1: 'Güçlü Tesis,',
      italic: 'Kusursuz İşçilik.',
      desc: 'Model geliştirmeden kalıp çıkarmaya, dikimden kalite kontrole kadar her aşamada güvenilir çözüm ortağınız.',
      image: 'assets/images/factory.png',
      cta: 'Üretim & Kalite',
      route: '/v2/uretim',
    },
    {
      kicker: 'ÖZEL KALIP & YIKAMA',
      shortTitle: 'Kot Pantolon Serisi',
      line1: 'Karakterli Kalıplar,',
      italic: 'Özgün Kot Üretimi.',
      desc: '11–14 Oz seçkin kot kumaşlarda taş, enzim ve lazer yıkama alternatifleriyle markanıza özel kot pantolon koleksiyonları.',
      image: 'assets/images/pantolondikim.png',
      cta: 'Kot Pantolon Grubu',
      route: '/v2/urunler',
      query: { kategori: 'kot-pantolon' },
    },
  ];

  marquee = [
    '15+ YILLIK DENEYİM',
    '%100 DOĞAL PENYE PAMUK',
    'AYLIK 500.000+ KAPASİTE',
    '30+ İŞ ORTAĞI MARKA',
    'KADIN · ERKEK · ÇOCUK İÇ GİYİM',
    'ÖZEL KALIP KOT PANTOLON',
  ];

  categories = [
    { id: 'erkek-ic-giyim', title: 'Erkek İç Giyim', note: 'Atlet, fanila, boxer, paçalı ve termal seriler', image: 'assets/images/products/code-001-penye-atlet.png', count: PRODUCTS.filter((p) => p.category === 'erkek-ic-giyim').length },
    { id: 'kadin-ic-giyim', title: 'Kadın İç Giyim', note: 'Güpürlü atlet, kombinezon, paçalı ve termal tayt', image: 'assets/images/products/code-166-gupurlu-atlet-siyah.png', count: PRODUCTS.filter((p) => p.category === 'kadin-ic-giyim').length },
    { id: 'erkek-cocuk', title: 'Erkek Çocuk', note: 'Doğal pamuk fanila, okul içliği ve boxerlar', image: 'assets/images/products/code-343-erkek-cocuk-boxer.png', count: PRODUCTS.filter((p) => p.category === 'erkek-cocuk').length },
    { id: 'kiz-cocuk', title: 'Kız Çocuk', note: 'Güpürlü atlet, bebe takım ve dizaltı tayt', image: 'assets/images/products/code-323-kiz-cocuk-tayt.png', count: PRODUCTS.filter((p) => p.category === 'kiz-cocuk').length },
    { id: 'kot-pantolon', title: 'Kot Pantolon', note: 'Özel yıkama, kalıp ve fason kot üretimi', image: 'assets/images/kotpantolon.png', count: PRODUCTS.filter((p) => p.category === 'kot-pantolon').length },
  ];

  featured = PRODUCTS.slice(0, 12);

  pillars = [
    { num: '01', title: 'Doğal Hammadde', desc: 'Cilt dostu, nefes alan %100 penye pamuk, esnek ribana ve azo-free boyalı sağlıklı kumaşlar.' },
    { num: '02', title: 'Yüksek Üretim Gücü', desc: 'Aylık 500.000+ adet kapasiteyle hem stoklu toptan hem markaya özel yüksek hacimli teslimat.' },
    { num: '03', title: 'Özel Etiket & Ambalaj', desc: 'Dokuma etiket, jakarlı logolu bel lastiği ve markanıza özel kutulu/poşetli paketleme.' },
    { num: '04', title: '4 Aşamalı Kontrol', desc: 'Kumaş girişi, kesim, dikim ve son ütü-paket aşamalarında titiz ölçü ve kalite denetimi.' },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.timer = setInterval(() => {
        this.activeSlide = (this.activeSlide + 1) % this.slides.length;
      }, 6000);
    }
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }

  selectSlide(i: number): void {
    this.activeSlide = i;
  }

  scrollTrack(dir: 'left' | 'right'): void {
    if (!this.track) return;
    const el = this.track.nativeElement;
    el.scrollBy({ left: dir === 'right' ? 320 : -320, behavior: 'smooth' });
  }
}
