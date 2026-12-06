import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { COMPANY_INFO, buildWhatsAppLink } from '../../data/site-data';

@Component({
  selector: 'app-v2-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="v2c-banner">
      <div class="v2c-wrap">
        <nav class="v2c-crumb"><a routerLink="/v2">Ana Sayfa</a><span>/</span><span>İletişim</span></nav>
        <h1>Bizimle <em>İletişime Geçin</em></h1>
        <p>Üyelik veya ödeme adımı olmadan doğrudan telefon, WhatsApp veya e-posta üzerinden üretim ekibimize ulaşın.</p>
      </div>
    </section>

    <section class="v2c-body">
      <div class="v2c-wrap v2c-grid">
        <div class="v2c-cards">
          <a [href]="company.phoneHref" class="v2c-card">
            <span>TELEFON</span>
            <strong>{{ company.phoneDisplay }}</strong>
            <p>Toptan satış ve üretim danışma hattı</p>
          </a>
          <a [href]="waDirect" target="_blank" rel="noopener noreferrer" class="v2c-card v2c-card--wa">
            <span>WHATSAPP</span>
            <strong>{{ company.phoneDisplay }}</strong>
            <p>Ürün kodlarıyla hızlı fiyat ve bilgi alın</p>
          </a>
          <a [href]="company.emailHref" class="v2c-card">
            <span>E-POSTA</span>
            <strong>{{ company.email }}</strong>
            <p>Kurumsal teklif ve numune talepleri</p>
          </a>
          <a [href]="company.mapsUrl" target="_blank" rel="noopener noreferrer" class="v2c-card">
            <span>ADRES</span>
            <strong>{{ company.address }}</strong>
            <p>{{ company.workingHours }} · Yol Tarifi ↗</p>
          </a>
        </div>

        <div class="v2c-form-box">
          <h2>Hızlı Teklif Mesajı</h2>
          <p>Bilgilerinizi girin, tek tıkla WhatsApp veya E-posta üzerinden gönderin.</p>
          <form (ngSubmit)="sendWa()" class="v2c-form">
            <input type="text" [(ngModel)]="form.name" name="cName" placeholder="Adınız / Firma Adı" required />
            <input type="tel" [(ngModel)]="form.phone" name="cPhone" placeholder="Telefon Numaranız" />
            <select [(ngModel)]="form.category" name="cCat">
              <option value="Erkek İç Giyim">Erkek İç Giyim</option>
              <option value="Kadın İç Giyim">Kadın İç Giyim</option>
              <option value="Çocuk İç Giyim">Çocuk İç Giyim</option>
              <option value="Kot Pantolon">Kot Pantolon</option>
              <option value="Özel Üretim">Markaya Özel Üretim</option>
            </select>
            <textarea [(ngModel)]="form.msg" name="cMsg" rows="4" placeholder="Ürün kodları, adet veya talebiniz..."></textarea>
            <div class="v2c-actions">
              <button type="submit" class="b-wa">WhatsApp ile Gönder</button>
              <button type="button" class="b-burg" (click)="sendEmail()">E-posta ile Gönder</button>
            </div>
          </form>
        </div>
      </div>

      <div class="v2c-wrap v2c-map">
        <iframe [src]="safeMap" title="Pamukoğlu Konum" loading="lazy"></iframe>
      </div>
    </section>
  `,
  styles: [`
    .v2c-wrap { width: min(1300px, calc(100% - 2.5rem)); margin-inline: auto; }
    .v2c-banner {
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
      .v2c-wrap { position: relative; z-index: 2; }
      h1 { font-family: var(--font-display); font-size: clamp(2.5rem, 4.6vw, 3.8rem); margin: 0 0 0.75rem; em { color: #f4dca8; font-style: italic; } }
      p { margin: 0; color: rgba(250,248,245,0.8); max-width: 60ch; }
    }
    .v2c-crumb { display: flex; gap: 0.5rem; font-size: 0.84rem; color: rgba(250,248,245,0.72); margin-bottom: 1rem; a:hover { color: #f4dca8; } }
    .v2c-body { padding-block: 4rem 5rem; background: #faf8f5; }
    .v2c-grid { display: grid; grid-template-columns: 0.92fr 1.08fr; gap: 2.5rem; margin-bottom: 3rem; }
    .v2c-cards { display: flex; flex-direction: column; gap: 0.85rem; }
    .v2c-card {
      padding: 1.25rem 1.4rem;
      border-radius: 16px;
      background: #ffffff;
      border: 1px solid rgba(28,23,26,0.09);
      span { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em; color: #6d243d; }
      strong { display: block; font-size: 1.04rem; margin: 0.25rem 0; color: #1c171a; }
      p { margin: 0; font-size: 0.84rem; color: #645a60; }
      &--wa { border-color: rgba(30,168,83,0.38); background: #f4fbf7; }
    }
    .v2c-form-box {
      padding: 2rem;
      border-radius: 20px;
      background: #ffffff;
      border: 1px solid rgba(28,23,26,0.09);
      h2 { font-family: var(--font-display); font-size: 2rem; margin: 0 0 0.35rem; }
      p { margin: 0 0 1.35rem; color: #645a60; font-size: 0.9rem; }
    }
    .v2c-form {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      input, select, textarea { font-family: inherit; font-size: 0.92rem; padding: 0.78rem 1rem; border-radius: 10px; border: 1px solid rgba(28,23,26,0.16); background: #faf8f5; }
    }
    .v2c-actions { display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 0.35rem; }
    .b-wa, .b-burg { padding: 0.8rem 1.5rem; border-radius: 999px; border: none; font-weight: 600; font-size: 0.88rem; color: #ffffff; }
    .b-wa { background: #1ea853; }
    .b-burg { background: #4b182a; }
    .v2c-map { border-radius: 20px; overflow: hidden; height: 380px; iframe { width: 100%; height: 100%; border: 0; } }
    @media (max-width: 860px) { .v2c-grid { grid-template-columns: 1fr; } }
  `],
})
export class V2ContactComponent {
  company = COMPANY_INFO;
  safeMap: SafeResourceUrl;
  waDirect = buildWhatsAppLink('Merhaba Pamukoğlu, iletişim sayfanızdan ulaşıyorum. Bilgi alabilir miyim?');
  form = { name: '', phone: '', category: 'Erkek İç Giyim', msg: '' };

  constructor(private sanitizer: DomSanitizer, @Inject(PLATFORM_ID) private platformId: object) {
    this.safeMap = this.sanitizer.bypassSecurityTrustResourceUrl(COMPANY_INFO.mapsEmbedUrl);
  }

  private text(): string {
    return [
      'Merhaba Pamukoğlu,',
      this.form.name ? `Ad / Firma: ${this.form.name}` : '',
      this.form.phone ? `Telefon: ${this.form.phone}` : '',
      `Ürün Grubu: ${this.form.category}`,
      this.form.msg ? `Not: ${this.form.msg}` : '',
    ].filter(Boolean).join('\n');
  }

  sendWa(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.open(buildWhatsAppLink(this.text()), '_blank', 'noopener,noreferrer');
    }
  }

  sendEmail(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.location.href = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent('Pamukoğlu Teklif Talebi')}&body=${encodeURIComponent(this.text())}`;
    }
  }
}
