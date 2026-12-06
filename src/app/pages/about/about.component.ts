import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { COMPANY_INFO, PRODUCTION_STEPS, STATS, buildWhatsAppLink } from '../../data/site-data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page-banner">
      <div class="container banner-grid">
        <div>
          <nav class="breadcrumb" aria-label="Sayfa yolu">
            <a routerLink="/">Ana Sayfa</a><span>/</span><span>Kurumsal</span>
          </nav>
          <p class="eyebrow eyebrow--light">PAMUKOĞLU TEKSTİL</p>
          <h1>Güvenle başlayan,<br /><em>kaliteyle büyüyen</em> iş birlikleri.</h1>
          <p class="section-lead">
            15 yılı aşkın tekstil deneyimimiz ve aylık 500.000+ adet üretim kapasitemizle erkek, kadın ve
            çocuk iç giyim ile kot pantolon gruplarında markaların güvenilir üretim ortağıyız.
          </p>
        </div>
        <div class="banner-photo">
          <img src="assets/images/factory.png" alt="Pamukoğlu Üretim Tesisi" />
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-card" *ngFor="let s of stats">
            <strong>{{ s.value }}</strong>
            <span>{{ s.label }}</span>
          </div>
        </div>

        <div class="story-grid">
          <div class="story-photo">
            <img src="assets/images/sewing.png" alt="Pamukoğlu hassas dikiş işçiliği" loading="lazy" />
          </div>
          <div class="story-copy">
            <p class="eyebrow">BİZ KİMİZ?</p>
            <h2 class="section-title">Her dikişte özen,<br /><em>her üründe konfor.</em></h2>
            <p>
              Pamukoğlu Tekstil olarak ürün geliştirmeden kumaş seçimine, kalıptan dikime ve son kalite
              kontrole kadar tüm aşamaları kendi bünyemizde titizlikle yönetiyoruz.
            </p>
            <p>
              Toptan hazır iç giyim serilerimizin yanı sıra markanıza özel etiket, ambalaj ve kalıp
              seçenekleriyle fason (private label) üretim desteği sağlıyoruz.
            </p>
            <div class="story-actions">
              <a routerLink="/urunler" class="btn btn-navy">Ürünlerimizi İnceleyin →</a>
              <a [href]="whatsappLink" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
                WhatsApp ile Görüşün
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad mission-section">
      <div class="container mission-grid">
        <article class="mission-card">
          <span class="m-tag">01 · MİSYONUMUZ</span>
          <h3>Markalara değer katan güvenilir üretim.</h3>
          <p>
            Doğal pamuklu kumaş, rahat kalıp ve dayanıklı işçiliği bir araya getirerek iş ortaklarımıza
            sürdürülebilir ve zamanında tedarik güvencesi sunmak.
          </p>
        </article>
        <article class="mission-card">
          <span class="m-tag">02 · VİZYONUMUZ</span>
          <h3>Yurt içi ve yurt dışında öncü çözüm ortağı.</h3>
          <p>
            Modern üretim teknolojileri, çevreye duyarlı kaynak kullanımı ve şeffaf iletişimle uzun vadeli
            kurumsal iş birliklerinin ilk tercihi olmak.
          </p>
        </article>
      </div>
    </section>

    <section class="section-pad">
      <div class="container">
        <p class="eyebrow">ÜRETİM &amp; KALİTE SÜRECİ</p>
        <h2 class="section-title">Beş adımda <em>kusursuz teslimat.</em></h2>
        <div class="process-row">
          <article class="p-card" *ngFor="let step of steps">
            <span>{{ step.number }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .banner-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 2.5rem; align-items: center; }
    .banner-photo {
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-md);
      aspect-ratio: 16 / 10;
      img { width: 100%; height: 100%; object-fit: cover; }
    }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; margin-bottom: 3.5rem; }
    .stat-card {
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 1.5rem;
      text-align: center;
      box-shadow: var(--shadow-xs);
      strong { display: block; font-family: var(--font-display); font-size: 2.2rem; color: var(--navy); line-height: 1.1; }
      span { font-size: 0.85rem; color: var(--text-muted); font-weight: 500; }
    }
    .story-grid { display: grid; grid-template-columns: 0.95fr 1.05fr; gap: 3rem; align-items: center; }
    .story-photo {
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-md);
      aspect-ratio: 4 / 3;
      img { width: 100%; height: 100%; object-fit: cover; }
    }
    .story-copy p { color: var(--text-muted); margin: 0 0 1.05rem; }
    .story-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.5rem; }
    .mission-section { background: #ffffff; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
    .mission-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.75rem; }
    .mission-card {
      padding: 2.25rem;
      border-radius: var(--radius-lg);
      background: var(--bg-page);
      border: 1px solid var(--border);
      .m-tag { font-size: 0.76rem; font-weight: 800; letter-spacing: 0.14em; color: var(--gold-dark); }
      h3 { font-family: var(--font-display); font-size: 1.75rem; color: var(--navy); margin: 0.5rem 0 0.75rem; }
      p { margin: 0; color: var(--text-muted); }
    }
    .process-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 1.15rem; margin-top: 2rem; }
    .p-card {
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 1.45rem;
      box-shadow: var(--shadow-xs);
      span { display: inline-flex; width: 36px; height: 36px; align-items: center; justify-content: center; border-radius: 10px; background: var(--bg-warm); color: var(--gold-dark); font-weight: 800; margin-bottom: 0.75rem; }
      h3 { font-size: 1rem; color: var(--navy); margin: 0 0 0.4rem; }
      p { margin: 0; font-size: 0.84rem; color: var(--text-muted); }
    }
    @media (max-width: 1020px) {
      .stats-grid, .process-row { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 820px) {
      .banner-grid, .story-grid, .mission-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 560px) {
      .stats-grid, .process-row { grid-template-columns: 1fr; }
    }
  `],
})
export class AboutComponent {
  company = COMPANY_INFO;
  stats = STATS;
  steps = PRODUCTION_STEPS;
  whatsappLink = buildWhatsAppLink('Merhaba Pamukoğlu, kurumsal iş birliği ve üretim hakkında bilgi almak istiyoruz.');
}
