import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { COMPANY_INFO, buildWhatsAppLink } from '../../data/site-data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="page-banner">
      <div class="container">
        <nav class="breadcrumb" aria-label="Sayfa yolu">
          <a routerLink="/">Ana Sayfa</a><span>/</span><span>İletişim</span>
        </nav>
        <p class="eyebrow eyebrow--light">HIZLI &amp; DOĞRUDAN ULAŞIM</p>
        <h1>Birlikte üretelim,<br /><em>birlikte büyüyelim.</em></h1>
        <p class="section-lead">
          Üyelik veya ödeme adımı olmadan telefon, WhatsApp veya e-posta üzerinden doğrudan ekibimize ulaşabilirsiniz.
        </p>
      </div>
    </section>

    <section class="section-pad">
      <div class="container contact-grid">
        <div class="info-col">
          <a [href]="company.phoneHref" class="info-card">
            <span class="ic-icon">📞</span>
            <div>
              <h3>Telefon</h3>
              <strong>{{ company.phoneDisplay }}</strong>
              <p>Toptan satış ve üretim danışma hattı</p>
            </div>
          </a>

          <a [href]="directWhatsApp" target="_blank" rel="noopener noreferrer" class="info-card info-card--wa">
            <span class="ic-icon">💬</span>
            <div>
              <h3>WhatsApp Teklif Hattı</h3>
              <strong>{{ company.phoneDisplay }}</strong>
              <p>Ürün kodlarıyla anında fiyat ve stok bilgisi alın</p>
            </div>
          </a>

          <a [href]="company.emailHref" class="info-card">
            <span class="ic-icon">✉</span>
            <div>
              <h3>E-posta</h3>
              <strong>{{ company.email }}</strong>
              <p>Kurumsal teklif ve numune talepleriniz için</p>
            </div>
          </a>

          <a [href]="company.mapsUrl" target="_blank" rel="noopener noreferrer" class="info-card">
            <span class="ic-icon">📍</span>
            <div>
              <h3>Adresimiz</h3>
              <strong>{{ company.address }}</strong>
              <p>{{ company.workingHours }} · Yol Tarifi Al ↗</p>
            </div>
          </a>
        </div>

        <div class="form-panel">
          <h2>Hızlı Teklif Mesajı Oluştur</h2>
          <p class="form-note">
            Bilgilerinizi doldurun, tek tıkla WhatsApp veya E-posta üzerinden hazır mesaj olarak iletin.
          </p>

          <form (ngSubmit)="sendViaWhatsApp()" class="inquiry-form">
            <div class="form-row">
              <label>
                <span>Adınız / Firma Adı</span>
                <input type="text" [(ngModel)]="form.name" name="name" placeholder="Örn: Ahmet Yılmaz" required />
              </label>
              <label>
                <span>Telefon</span>
                <input type="tel" [(ngModel)]="form.phone" name="phone" placeholder="05XX XXX XX XX" />
              </label>
            </div>

            <div class="form-row">
              <label>
                <span>Ürün Grubu</span>
                <select [(ngModel)]="form.category" name="category">
                  <option value="Erkek İç Giyim">Erkek İç Giyim</option>
                  <option value="Kadın İç Giyim">Kadın İç Giyim</option>
                  <option value="Çocuk İç Giyim">Çocuk İç Giyim</option>
                  <option value="Kot Pantolon">Kot Pantolon</option>
                  <option value="Markaya Özel Fason Üretim">Markaya Özel Fason Üretim</option>
                </select>
              </label>
              <label>
                <span>Ürün Kodu / Adet</span>
                <input type="text" [(ngModel)]="form.quantity" name="quantity" placeholder="Örn: Kod 001 - 500 adet" />
              </label>
            </div>

            <label>
              <span>Mesajınız</span>
              <textarea [(ngModel)]="form.message" name="message" rows="4" placeholder="Talep ettiğiniz ürün kodları, bedenler veya özel üretim notlarınız..."></textarea>
            </label>

            <div class="form-actions">
              <button type="submit" class="btn btn-whatsapp">WhatsApp ile Gönder</button>
              <button type="button" class="btn btn-navy" (click)="sendViaEmail()">E-posta ile Gönder</button>
            </div>
          </form>
        </div>
      </div>
    </section>

    <section class="map-section">
      <div class="container">
        <div class="map-wrap">
          <iframe
            [src]="safeMapUrl"
            title="Pamukoğlu Tekstil Konumu"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-grid { display: grid; grid-template-columns: 0.92fr 1.08fr; gap: 2.5rem; align-items: start; }
    .info-col { display: flex; flex-direction: column; gap: 0.9rem; }
    .info-card {
      display: flex;
      gap: 1rem;
      padding: 1.25rem 1.4rem;
      border-radius: var(--radius-md);
      background: #ffffff;
      border: 1px solid var(--border);
      box-shadow: var(--shadow-xs);
      transition: transform var(--transition), border-color var(--transition);
      &:hover { transform: translateY(-2px); border-color: var(--gold); }
      h3 { margin: 0; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--gold-dark); }
      strong { display: block; color: var(--navy); font-size: 1rem; margin: 0.2rem 0; }
      p { margin: 0; font-size: 0.84rem; color: var(--text-muted); }
    }
    .info-card--wa { border-color: rgba(31, 168, 85, 0.35); background: #f4fbf7; }
    .ic-icon {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: var(--bg-soft);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
      flex-shrink: 0;
    }
    .form-panel {
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 2rem;
      box-shadow: var(--shadow-sm);
      h2 { font-family: var(--font-display); font-size: 1.85rem; color: var(--navy); margin: 0 0 0.45rem; }
      .form-note { color: var(--text-muted); font-size: 0.9rem; margin: 0 0 1.4rem; }
    }
    .inquiry-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      label {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        span { font-size: 0.84rem; font-weight: 600; color: var(--navy); }
        input, select, textarea {
          font-family: inherit;
          font-size: 0.92rem;
          padding: 0.75rem 1rem;
          border-radius: 10px;
          border: 1px solid var(--border-strong);
          background: var(--bg-page);
          color: var(--text-main);
          outline: none;
          &:focus { border-color: var(--navy); background: #ffffff; }
        }
      }
    }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 0.35rem; }
    .map-section { padding-bottom: 4.5rem; }
    .map-wrap {
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
      height: 400px;
      iframe { width: 100%; height: 100%; border: 0; }
    }
    @media (max-width: 860px) {
      .contact-grid, .form-row { grid-template-columns: 1fr; }
    }
  `],
})
export class ContactComponent {
  company = COMPANY_INFO;
  safeMapUrl: SafeResourceUrl;
  directWhatsApp = buildWhatsAppLink('Merhaba Pamukoğlu, iletişim sayfanızdan ulaşıyorum. Bilgi alabilir miyim?');

  form = {
    name: '',
    phone: '',
    category: 'Erkek İç Giyim',
    quantity: '',
    message: '',
  };

  constructor(
    private sanitizer: DomSanitizer,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    this.safeMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(COMPANY_INFO.mapsEmbedUrl);
  }

  private buildFormattedMessage(): string {
    return [
      'Merhaba Pamukoğlu,',
      this.form.name ? `Ad / Firma: ${this.form.name}` : '',
      this.form.phone ? `Telefon: ${this.form.phone}` : '',
      `Ürün Grubu: ${this.form.category}`,
      this.form.quantity ? `Kod / Adet: ${this.form.quantity}` : '',
      this.form.message ? `Not: ${this.form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  sendViaWhatsApp(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.open(buildWhatsAppLink(this.buildFormattedMessage()), '_blank', 'noopener,noreferrer');
    }
  }

  sendViaEmail(): void {
    if (isPlatformBrowser(this.platformId)) {
      const subject = encodeURIComponent(`Pamukoğlu Teklif Talebi — ${this.form.category}`);
      const body = encodeURIComponent(this.buildFormattedMessage());
      window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
    }
  }
}
