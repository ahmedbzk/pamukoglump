import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PRODUCTION_STEPS, STATS } from '../../data/site-data';

@Component({
  selector: 'app-v2-production',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="v2pr-banner">
      <div class="v2pr-wrap">
        <nav class="v2pr-crumb"><a routerLink="/v2">Ana Sayfa</a><span>/</span><span>Üretim &amp; Kalite</span></nav>
        <h1>Üretim Gücümüz &amp; <em>Kumaş Atölyesi</em></h1>
        <p>Doğal pamuk seçiminden son paketlemeye kadar beş aşamalı şeffaf üretim, yüksek kapasite ve titiz kalite kontrol standardı.</p>
      </div>
    </section>

    <!-- CAPACITY & FACILITY METRICS -->
    <section class="v2pr-metrics">
      <div class="v2pr-wrap v2pr-m-grid">
        <article *ngFor="let m of facilityCards">
          <strong>{{ m.value }}</strong>
          <h3>{{ m.title }}</h3>
          <p>{{ m.desc }}</p>
        </article>
      </div>
    </section>

    <!-- INTERACTIVE FABRIC LAB -->
    <section class="v2pr-lab">
      <div class="v2pr-wrap">
        <span class="v2pr-eyebrow">KUMAŞ TEKNOLOJİSİ</span>
        <h2 class="sec-h2">Kullandığımız <em>Seçkin Kumaşlar</em></h2>

        <div class="v2pr-tabs">
          <button
            *ngFor="let f of fabrics; let i = index"
            type="button"
            [class.active]="i === activeTab"
            (click)="activeTab = i"
          >
            {{ f.title }}
          </button>
        </div>

        <div class="v2pr-stage">
          <img [src]="fabrics[activeTab].image" [alt]="fabrics[activeTab].title" />
          <div>
            <span>{{ fabrics[activeTab].sub }}</span>
            <h2>{{ fabrics[activeTab].title }}</h2>
            <p>{{ fabrics[activeTab].desc }}</p>
            <div class="v2pr-spec-row">
              <div *ngFor="let sp of fabrics[activeTab].specs">
                <small>{{ sp.label }}</small>
                <strong>{{ sp.value }}</strong>
              </div>
            </div>
            <ul>
              <li *ngFor="let b of fabrics[activeTab].bullets">{{ b }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 5 STEPS -->
    <section class="v2pr-steps-sec">
      <div class="v2pr-wrap">
        <span class="v2pr-eyebrow">ÜRETİM AKIŞI</span>
        <h2 class="sec-h2">Beş Adımda <em>Üretim Süreci</em></h2>
        <div class="v2pr-steps">
          <article *ngFor="let s of steps">
            <span>{{ s.number }}</span>
            <h3>{{ s.title }}</h3>
            <p>{{ s.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- SUSTAINABILITY & QUALITY ASSURANCE -->
    <section class="v2pr-sustain">
      <div class="v2pr-wrap v2pr-sus-grid">
        <div class="v2pr-sus-copy">
          <span class="v2pr-eyebrow v2pr-eyebrow--light">KALİTE &amp; SÜRDÜRÜLEBİLİRLİK</span>
          <h2>Sorumlu Üretim, <em>Uzun Ömürlü Ürünler</em></h2>
          <p>
            Kaliteyi yalnızca son kontrole bırakmıyor; ham kumaş kabulünden kesim verimliliğine,
            dikiş mukavemetinden çevreye duyarlı ambalajlamaya kadar her detayı takip ediyoruz.
          </p>
          <div class="v2pr-checks">
            <div>✦ Kumaş çekmezlik ve gramaj ön testi</div>
            <div>✦ Dijital pastal planlama ile minimum kumaş firesi</div>
            <div>✦ Azo-free, cilt dostu boya ve aksesuar seçimi</div>
            <div>✦ İhracat ve toptan standartlarında son ölçü kontrolü</div>
          </div>
        </div>
        <div class="v2pr-sus-img">
          <img src="assets/images/cotton.png" alt="Doğal pamuk ve sorumlu üretim" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- FAQ ACCORDION -->
    <section class="v2pr-faq">
      <div class="v2pr-wrap v2pr-faq-box">
        <span class="v2pr-eyebrow">SIKÇA SORULAN SORULAR</span>
        <h2 class="sec-h2">Üretim Hakkında <em>Merak Edilenler</em></h2>
        <details *ngFor="let f of faqs">
          <summary>{{ f.q }}</summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
    </section>
  `,
  styles: [`
    .v2pr-wrap { width: min(1300px, calc(100% - 2.5rem)); margin-inline: auto; }
    .v2pr-banner {
      position: relative;
      overflow: hidden;
      padding-top: 175px;
      padding-bottom: 3.75rem;
      background-color: #240a13;
      background-image:
        radial-gradient(circle at 86% 48%, rgba(212, 166, 98, 0.22), transparent 42%),
        repeating-linear-gradient(45deg, rgba(244, 220, 168, 0.035) 0 1px, transparent 1px 24px),
        repeating-linear-gradient(-45deg, rgba(244, 220, 168, 0.035) 0 1px, transparent 1px 24px),
        linear-gradient(135deg, #240a13 0%, #4b182a 60%, #191317 100%);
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
      .v2pr-wrap { position: relative; z-index: 2; }
      h1 { font-family: var(--font-display); font-size: clamp(2.5rem, 4.6vw, 3.8rem); margin: 0 0 0.75rem; em { color: #f4dca8; font-style: italic; } }
      p { margin: 0; color: rgba(250,248,245,0.8); max-width: 62ch; }
    }
    .v2pr-crumb { display: flex; gap: 0.5rem; font-size: 0.84rem; color: rgba(250,248,245,0.72); margin-bottom: 1rem; a:hover { color: #f4dca8; } }
    .v2pr-eyebrow { display: inline-block; font-size: 0.74rem; font-weight: 700; letter-spacing: 0.2em; color: #6d243d; margin-bottom: 0.65rem; &--light { color: #f4dca8; } }
    .sec-h2 { font-family: var(--font-display); font-size: clamp(2.1rem, 3.6vw, 3.1rem); margin: 0 0 1.75rem; em { color: #6d243d; font-style: italic; } }

    .v2pr-metrics { padding-block: 3.5rem; background: #ffffff; border-bottom: 1px solid rgba(28,23,26,0.08); }
    .v2pr-m-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
      article {
        padding: 1.65rem;
        border-radius: 18px;
        background: #faf8f5;
        border: 1px solid rgba(28,23,26,0.08);
        strong { display: block; font-family: var(--font-display); font-size: 2.3rem; color: #4b182a; line-height: 1; margin-bottom: 0.4rem; }
        h3 { font-size: 0.98rem; margin: 0 0 0.4rem; color: #1c171a; }
        p { margin: 0; font-size: 0.84rem; color: #645a60; }
      }
    }

    .v2pr-lab { padding-block: 4.5rem; background: #faf8f5; }
    .v2pr-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem;
      margin-bottom: 2rem;
      button {
        padding: 0.72rem 1.4rem;
        border-radius: 999px;
        border: 1px solid rgba(28,23,26,0.16);
        background: #ffffff;
        font-weight: 600;
        color: #1c171a;
        transition: all 0.25s ease;
        &.active { background: #4b182a; border-color: #4b182a; color: #f4dca8; }
      }
    }
    .v2pr-stage {
      display: grid;
      grid-template-columns: 0.95fr 1.05fr;
      gap: 2.75rem;
      align-items: center;
      background: #ffffff;
      border: 1px solid rgba(28,23,26,0.09);
      border-radius: 22px;
      padding: 2rem;
      img { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: 16px; }
      span { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #9c6e2c; }
      h2 { font-family: var(--font-display); font-size: 2.3rem; margin: 0.35rem 0 0.85rem; }
      p { color: #645a60; margin: 0 0 1.25rem; }
      ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; li { font-weight: 500; &::before { content: '✦ '; color: #6d243d; } } }
    }
    .v2pr-spec-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.75rem;
      margin-bottom: 1.25rem;
      div { padding: 0.75rem; border-radius: 10px; background: #faf8f5; border: 1px solid rgba(28,23,26,0.08); small { display: block; font-size: 0.72rem; color: #6d243d; } strong { font-size: 0.84rem; } }
    }

    .v2pr-steps-sec { padding-block: 4.5rem; background: #ffffff; border-top: 1px solid rgba(28,23,26,0.08); }
    .v2pr-steps {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 1.15rem;
      article {
        padding: 1.5rem;
        border-radius: 16px;
        background: #faf8f5;
        border: 1px solid rgba(28,23,26,0.09);
        span { font-family: var(--font-display); font-size: 1.9rem; font-weight: 700; color: #4b182a; }
        h3 { margin: 0.45rem 0 0.45rem; font-size: 1rem; }
        p { margin: 0; font-size: 0.85rem; color: #645a60; }
      }
    }

    .v2pr-sustain {
      padding-block: 5rem;
      background: linear-gradient(135deg, #240a13 0%, #3d1522 60%, #191317 100%);
      color: #ffffff;
    }
    .v2pr-sus-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 3rem; align-items: center; }
    .v2pr-sus-copy {
      h2 { font-family: var(--font-display); font-size: clamp(2.1rem, 3.6vw, 3.1rem); margin: 0 0 1rem; em { color: #f4dca8; font-style: italic; } }
      p { color: rgba(250,248,245,0.8); margin: 0 0 1.6rem; }
    }
    .v2pr-checks { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; div { padding: 0.8rem 1rem; border-radius: 12px; background: rgba(255,255,255,0.07); border: 1px solid rgba(244,220,168,0.2); font-size: 0.88rem; } }
    .v2pr-sus-img { border-radius: 22px; overflow: hidden; border: 1px solid rgba(244,220,168,0.28); img { width: 100%; aspect-ratio: 4/3; object-fit: cover; } }

    .v2pr-faq { padding-block: 4.5rem 5.5rem; background: #faf8f5; }
    .v2pr-faq-box {
      max-width: 880px;
      details {
        background: #ffffff;
        border: 1px solid rgba(28,23,26,0.09);
        border-radius: 14px;
        padding: 1.15rem 1.4rem;
        margin-bottom: 0.8rem;
        summary { font-weight: 700; cursor: pointer; color: #1c171a; }
        p { margin: 0.75rem 0 0; font-size: 0.92rem; color: #645a60; }
      }
    }

    @media (max-width: 1020px) { .v2pr-m-grid, .v2pr-steps { grid-template-columns: repeat(2, 1fr); } .v2pr-stage, .v2pr-sus-grid { grid-template-columns: 1fr; } }
    @media (max-width: 580px) { .v2pr-m-grid, .v2pr-steps, .v2pr-spec-row, .v2pr-checks { grid-template-columns: 1fr; } }
  `],
})
export class V2ProductionComponent {
  steps = PRODUCTION_STEPS;
  stats = STATS;
  activeTab = 0;

  facilityCards = [
    { value: '500K+', title: 'Aylık Üretim Kapasitesi', desc: 'İç giyim ve kot pantolon hatlarında yüksek hacimli kesintisiz seri üretim.' },
    { value: '4 Aşama', title: 'Kalite Kontrol Sistemi', desc: 'Kumaş girişi, kesim, dikim ve paketleme aşamalarında ölçü ve dikiş denetimi.' },
    { value: '7–14 Gün', title: 'Hızlı Numune Hazırlığı', desc: 'Markanıza özel model, kalıp ve kumaş onayı için çevik numune ekibi.' },
    { value: '%100', title: 'Özel Etiket & Ambalaj', desc: 'Dokuma etiket, jakarlı bel lastiği ve kurumsal kutu/poşet uygulaması.' },
  ];

  fabrics = [
    {
      title: '%100 Penye Pamuk',
      sub: 'Doğal & Nefes Alan',
      image: 'assets/images/cotton.png',
      desc: 'Taranmış uzun elyaflı pamuk ipliklerinden örülen penye kumaşlarımız ciltte ipeksi yumuşaklık ve yüksek yıkama dayanımı sunar.',
      specs: [
        { label: 'İplik', value: '30/1 – 40/1 Penye' },
        { label: 'Sezon', value: '4 Mevsim' },
        { label: 'Dayanım', value: 'Sanfor Kontrollü' },
      ],
      bullets: ['Ter emici doğal lif yapısı', 'Sık yıkamaya karşı tüylenme direnci', 'Azo-free güvenli boyama'],
    },
    {
      title: 'Esnek Ribana & Likra',
      sub: 'Formunu Koruyan Örgü',
      image: 'assets/images/fabric.png',
      desc: 'Vücut hatlarına nazikçe uyum sağlayan esnek ribana ve elastan karışımlı kumaşlarla gün boyu iz bırakmayan konfor.',
      specs: [
        { label: 'Karışım', value: '%95 Pamuk %5 Elastan' },
        { label: 'Esneklik', value: 'Yüksek Toparlama' },
        { label: 'Kullanım', value: 'Boxer, Atlet, Güpür' },
      ],
      bullets: ['Yüksek toparlama gücü', 'Sıkmayan yumuşak bel lastikleri', 'Güpür ve saten biyelerle tam uyum'],
    },
    {
      title: 'İnterlok & Termal',
      sub: 'Kışlık Isı Yalıtımı',
      image: 'assets/images/sewing.png',
      desc: 'Çift katlı interlok örgü ve şardonlu termal yüzey ile soğuk günlerde sıcak tutan nefes alan kışlık içlik serileri.',
      specs: [
        { label: 'Örgü', value: 'Çift Plaka İnterlok' },
        { label: 'Sezon', value: 'Sonbahar – Kış' },
        { label: 'Konfor', value: 'Terletmez Yalıtım' },
      ],
      bullets: ['Hafif yapıda üstün ısı dengesi', 'Terletmeyen termal doku', 'Erkek, kadın ve çocuk kışlık stok'],
    },
    {
      title: 'Özel Yıkama Kot Kumaş',
      sub: '11–14 Oz Kot Koleksiyonu',
      image: 'assets/images/kotpantolon.png',
      desc: 'Klasik %100 pamuk ve esnek kot kumaşlarda taş, enzim ve lazer yıkamalarla markanıza özel kalıp üretimi.',
      specs: [
        { label: 'Ağırlık', value: '11 Oz – 14 Oz' },
        { label: 'Yıkama', value: 'Taş · Enzim · Lazer' },
        { label: 'Kalıp', value: 'Slim · Regular · Wide' },
      ],
      bullets: ['Özel düğme, perçin ve arka etiket', 'Hassas ölçü ve dikiş kontrolü', 'İhracat standartlarında paketleme'],
    },
  ];

  faqs = [
    { q: 'Minimum sipariş adedi (MOQ) nedir?', a: 'Stoklu toptan iç giyim serilerinde seri/asorti bazlı, markaya özel fason üretimde ise model ve kumaş türüne göre esnek adetlerle çalışıyoruz.' },
    { q: 'Kendi markamın etiketi ve lastiğiyle üretim yapabilir misiniz?', a: 'Evet. Dokuma etiket, baskı etiket, özel logolu bel lastiği ve markanıza özel kutu/poşet ambalaj uygulamaları yapıyoruz.' },
    { q: 'Site üzerinden üyelik veya online ödeme gerekiyor mu?', a: 'Hayır. Tüm teklif ve sipariş süreçleri doğrudan satış ve üretim ekibimizle şeffaf iletişim üzerinden yürütülür.' },
  ];
}
