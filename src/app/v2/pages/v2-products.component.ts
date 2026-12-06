import { Component, ElementRef, Inject, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  COMPANY_INFO,
  MAIN_CATEGORIES,
  PRODUCTS,
  ProductCategoryId,
  ProductItem,
  ProductSubType,
  SUB_TYPES,
  buildWhatsAppLink,
} from '../../data/site-data';

@Component({
  selector: 'app-v2-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="v2p-banner">
      <div class="v2p-wrap">
        <nav class="v2p-crumb">
          <a routerLink="/v2">Ana Sayfa</a><span>/</span><span>Ürünler</span>
        </nav>
        <h1>Ürün <em>Kataloğu</em></h1>
        <p>Erkek, kadın, çocuk iç giyim ve kot pantolon modellerimizi sol menüden filtreleyerek inceleyin.</p>
      </div>
    </section>

    <section class="v2p-body">
      <div class="v2p-wrap">
        <div class="v2p-mobile-bar">
          <button type="button" (click)="mobileFilterOpen = !mobileFilterOpen">
            {{ mobileFilterOpen ? 'Filtreleri Gizle' : 'Filtrele' }}
            <span *ngIf="activeCount > 0">({{ activeCount }})</span>
          </button>
          <span><strong>{{ filtered.length }}</strong> ürün</span>
        </div>

        <div class="v2p-layout">
          <!-- LEFT COLLAPSIBLE ACCORDION FILTER SIDEBAR -->
          <aside class="v2p-sidebar" [class.open]="mobileFilterOpen">
            <div class="v2p-side-head">
              <strong>Filtreler</strong>
              <button *ngIf="activeCount > 0" type="button" (click)="resetAll()">Temizle ({{ activeCount }})</button>
            </div>

            <div class="v2p-search">
              <input type="search" [(ngModel)]="search" placeholder="Kod (001, 166...) veya ürün ara" />
            </div>

            <!-- Accordion: Kategori -->
            <div class="v2p-acc">
              <button type="button" class="v2p-acc-head" (click)="acc.cat = !acc.cat">
                <span>Kategoriler</span>
                <span>{{ acc.cat ? '−' : '+' }}</span>
              </button>
              <div class="v2p-acc-body" *ngIf="acc.cat">
                <label *ngFor="let c of categories" [class.on]="selCats.has(c.id)">
                  <input type="checkbox" [checked]="selCats.has(c.id)" (change)="toggleCat(c.id)" />
                  <span>{{ c.label }}</span>
                  <small>{{ catCount(c.id) }}</small>
                </label>
              </div>
            </div>

            <!-- Accordion: Model Tipi -->
            <div class="v2p-acc">
              <button type="button" class="v2p-acc-head" (click)="acc.sub = !acc.sub">
                <span>Model Tipi</span>
                <span>{{ acc.sub ? '−' : '+' }}</span>
              </button>
              <div class="v2p-acc-body" *ngIf="acc.sub">
                <label *ngFor="let s of subTypes" [class.on]="selSubs.has(s.id)">
                  <input type="checkbox" [checked]="selSubs.has(s.id)" (change)="toggleSub(s.id)" />
                  <span>{{ s.label }}</span>
                </label>
              </div>
            </div>

            <!-- Accordion: Kumaş -->
            <div class="v2p-acc">
              <button type="button" class="v2p-acc-head" (click)="acc.fab = !acc.fab">
                <span>Kumaş Yapısı</span>
                <span>{{ acc.fab ? '−' : '+' }}</span>
              </button>
              <div class="v2p-acc-body" *ngIf="acc.fab">
                <label *ngFor="let f of fabrics" [class.on]="selFabs.has(f.id)">
                  <input type="checkbox" [checked]="selFabs.has(f.id)" (change)="toggleFab(f.id)" />
                  <span>{{ f.label }}</span>
                </label>
              </div>
            </div>

            <!-- Accordion: Renk -->
            <div class="v2p-acc">
              <button type="button" class="v2p-acc-head" (click)="acc.col = !acc.col">
                <span>Renk Seçeneği</span>
                <span>{{ acc.col ? '−' : '+' }}</span>
              </button>
              <div class="v2p-acc-colors" *ngIf="acc.col">
                <button
                  *ngFor="let col of colors"
                  type="button"
                  [class.on]="selCols.has(col.id)"
                  (click)="toggleCol(col.id)"
                >
                  <i [style.backgroundColor]="col.hex"></i>
                  <span>{{ col.label }}</span>
                </button>
              </div>
            </div>
          </aside>

          <!-- RIGHT PRODUCT GRID -->
          <div class="v2p-main" #catalogTop>
            <div class="v2p-toolbar">
              <span>Toplam <strong>{{ filtered.length }}</strong> model</span>
              <div class="v2p-sort">
                <label for="v2sort">Sırala:</label>
                <select id="v2sort" [(ngModel)]="sortBy">
                  <option value="default">Önerilen</option>
                  <option value="code-asc">Kod (A → Z)</option>
                  <option value="code-desc">Kod (Z → A)</option>
                </select>
              </div>
            </div>

            <div class="v2p-grid" *ngIf="filtered.length > 0; else emptyTpl">
              <article class="v2p-card" *ngFor="let p of filtered">
                <div class="v2p-media" (click)="activeProduct = p" role="button" tabindex="0">
                  <img [src]="p.image" [alt]="p.name" loading="lazy" />
                  <span class="v2p-code">Kod: {{ p.code }}</span>
                  <span class="v2p-badge" *ngIf="p.badge">{{ p.badge }}</span>
                </div>
                <div class="v2p-info">
                  <span class="v2p-cat">{{ p.categoryLabel }}</span>
                  <h3>{{ p.name }}</h3>
                  <p class="v2p-spec">{{ p.fabric }} · {{ p.sizes }}</p>
                  <div class="v2p-dots">
                    <span *ngFor="let c of p.colors" [style.backgroundColor]="c"></span>
                  </div>
                  <div class="v2p-btns">
                    <button type="button" class="b-outline" (click)="activeProduct = p">Detaylar</button>
                    <a [href]="waLink(p)" target="_blank" rel="noopener noreferrer" class="b-wa">WhatsApp</a>
                  </div>
                </div>
              </article>
            </div>

            <ng-template #emptyTpl>
              <div class="v2p-empty">
                <p>Seçilen filtrelere uygun ürün bulunamadı.</p>
                <button type="button" (click)="resetAll()">Filtreleri Sıfırla</button>
              </div>
            </ng-template>
          </div>
        </div>
      </div>
    </section>

    <!-- B2B SIZE, FABRIC & PRIVATE LABEL GUIDE -->
    <section class="v2p-guide">
      <div class="v2p-wrap">
        <div class="v2p-guide-head">
          <span>TOPTAN &amp; ÖZEL ÜRETİM REHBERİ</span>
          <h2>Sipariş ve <em>Üretim Bilgileri</em></h2>
        </div>

        <div class="v2p-guide-grid">
          <article>
            <strong>01 · Asorti &amp; Beden Dağılımı</strong>
            <p>Erkek ve kadın iç giyimde S–4XL, çocuk serilerinde 1–10 yaş arası standart asortili paketler veya markanıza özel beden oranlarıyla üretim yapılır.</p>
          </article>
          <article>
            <strong>02 · Özel Etiket &amp; Ambalaj</strong>
            <p>Katalogdaki tüm iç giyim ve kot pantolon modelleri kendi marka etiketiniz, barkodunuz ve tekli/çoklu kutu ambalajınızla hazırlanabilir.</p>
          </article>
          <article>
            <strong>03 · Hızlı Teklif &amp; Numune</strong>
            <p>Beğendiğiniz ürün kodlarını (ör. Kod 001, 166, 343) WhatsApp üzerinden ileterek güncel toptan fiyat listesi ve numune talebi oluşturabilirsiniz.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- DETAIL MODAL -->
    <div class="v2p-modal-bg" *ngIf="activeProduct" (click)="activeProduct = null">
      <div class="v2p-modal" (click)="$event.stopPropagation()">
        <button type="button" class="v2p-close" (click)="activeProduct = null">✕</button>
        <div class="v2p-modal-grid">
          <img [src]="activeProduct.image" [alt]="activeProduct.name" />
          <div class="v2p-modal-copy">
            <span class="v2p-cat">{{ activeProduct.categoryLabel }} · Kod {{ activeProduct.code }}</span>
            <h2>{{ activeProduct.name }}</h2>
            <p>{{ activeProduct.description }}</p>
            <div class="v2p-modal-specs">
              <div><span>Kumaş</span><strong>{{ activeProduct.fabric }}</strong></div>
              <div><span>Bedenler</span><strong>{{ activeProduct.sizes }}</strong></div>
            </div>
            <div class="v2p-modal-actions">
              <a [href]="waLink(activeProduct)" target="_blank" rel="noopener noreferrer" class="b-wa">WhatsApp ile Fiyat Al</a>
              <a [href]="company.phoneHref" class="b-burgundy">{{ company.phoneDisplay }}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .v2p-wrap { width: min(1300px, calc(100% - 2.5rem)); margin-inline: auto; }
    .v2p-banner {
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
      .v2p-wrap { position: relative; z-index: 2; }
      h1 { font-family: var(--font-display); font-size: clamp(2.5rem, 4.6vw, 3.8rem); margin: 0 0 0.65rem; em { color: #f4dca8; font-style: italic; } }
      p { margin: 0; color: rgba(250,248,245,0.8); max-width: 58ch; }
    }
    .v2p-crumb { display: flex; gap: 0.5rem; font-size: 0.84rem; color: rgba(250,248,245,0.72); margin-bottom: 1rem; a:hover { color: #f4dca8; } }
    .v2p-body { padding-block: 3.5rem 5rem; background: #faf8f5; }
    .v2p-mobile-bar {
      display: none;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.25rem;
      button { padding: 0.55rem 1.2rem; border-radius: 999px; border: none; background: #4b182a; color: #ffffff; font-weight: 600; }
    }
    .v2p-layout { display: grid; grid-template-columns: 290px 1fr; gap: 2rem; align-items: start; }
    .v2p-sidebar {
      position: sticky;
      top: 98px;
      max-height: calc(100vh - 114px);
      overflow-y: auto;
      overscroll-behavior: contain;
      scrollbar-width: thin;
      scrollbar-color: #d4a662 transparent;
      background: #ffffff;
      border: 1px solid rgba(28,23,26,0.1);
      border-radius: 18px;
      box-shadow: 0 10px 26px rgba(21,18,21,0.06);
    }
    .v2p-side-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 1.2rem;
      background: #4b182a;
      color: #ffffff;
      button { border: 1px solid rgba(244,220,168,0.45); background: transparent; color: #f4dca8; border-radius: 999px; padding: 0.2rem 0.65rem; font-size: 0.74rem; }
    }
    .v2p-search {
      padding: 0.9rem 1rem;
      input { width: 100%; padding: 0.62rem 0.9rem; border-radius: 10px; border: 1px solid rgba(28,23,26,0.16); background: #faf8f5; font-family: inherit; font-size: 0.85rem; }
    }
    .v2p-acc { border-top: 1px solid rgba(28,23,26,0.09); }
    .v2p-acc-head {
      width: 100%;
      display: flex;
      justify-content: space-between;
      padding: 0.9rem 1.15rem;
      border: none;
      background: transparent;
      font-weight: 700;
      font-size: 0.88rem;
      color: #1c171a;
    }
    .v2p-acc-body {
      padding: 0 1rem 0.95rem;
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      label {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        padding: 0.45rem 0.6rem;
        border-radius: 8px;
        font-size: 0.84rem;
        cursor: pointer;
        small { margin-left: auto; color: #7a6d74; }
        &.on { background: rgba(75,24,42,0.1); color: #4b182a; font-weight: 700; }
      }
    }
    .v2p-acc-colors {
      padding: 0 1rem 0.95rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.4rem;
      button {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        padding: 0.4rem 0.55rem;
        border-radius: 8px;
        border: 1px solid rgba(28,23,26,0.12);
        background: #faf8f5;
        font-size: 0.76rem;
        i { width: 13px; height: 13px; border-radius: 50%; border: 1px solid rgba(0,0,0,0.22); }
        &.on { border-color: #4b182a; background: rgba(75,24,42,0.1); font-weight: 700; }
      }
    }
    .v2p-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.25rem;
      padding: 0.8rem 1.15rem;
      background: #ffffff;
      border: 1px solid rgba(28,23,26,0.09);
      border-radius: 14px;
      font-size: 0.88rem;
    }
    .v2p-sort {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      select { font-family: inherit; padding: 0.35rem 0.65rem; border-radius: 8px; border: 1px solid rgba(28,23,26,0.18); }
    }
    .v2p-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.35rem; }
    .v2p-card {
      background: #ffffff;
      border: 1px solid rgba(28,23,26,0.09);
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
      &:hover { transform: translateY(-5px); box-shadow: 0 18px 38px rgba(42,13,23,0.1); }
    }
    .v2p-media {
      position: relative;
      aspect-ratio: 4 / 4.3;
      background: #f2ece4;
      cursor: pointer;
      overflow: hidden;
      img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
    }
    .v2p-code { position: absolute; bottom: 0.6rem; left: 0.6rem; padding: 0.22rem 0.6rem; border-radius: 6px; background: rgba(21,18,21,0.9); color: #f4dca8; font-size: 0.72rem; font-weight: 700; }
    .v2p-badge { position: absolute; top: 0.6rem; right: 0.6rem; padding: 0.22rem 0.6rem; border-radius: 999px; background: #d4a662; color: #151215; font-size: 0.68rem; font-weight: 800; }
    .v2p-info {
      padding: 1.1rem;
      display: flex;
      flex-direction: column;
      flex: 1;
      h3 { font-size: 0.96rem; margin: 0.3rem 0 0.45rem; color: #1c171a; }
      .v2p-spec { font-size: 0.76rem; color: #645a60; margin: 0 0 0.75rem; flex: 1; }
    }
    .v2p-cat { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #6d243d; }
    .v2p-dots { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 0.85rem; span { width: 13px; height: 13px; border-radius: 50%; border: 1px solid rgba(0,0,0,0.22); } }
    .v2p-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
    .b-outline, .b-wa, .b-burgundy {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.55rem 0.85rem;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .b-outline { border: 1px solid rgba(28,23,26,0.22); background: transparent; color: #1c171a; }
    .b-wa { border: none; background: #1ea853; color: #ffffff; }
    .b-burgundy { border: none; background: #4b182a; color: #ffffff; }
    .v2p-empty { text-align: center; padding: 3rem; background: #ffffff; border-radius: 16px; button { padding: 0.6rem 1.3rem; border-radius: 999px; border: none; background: #4b182a; color: #fff; font-weight: 600; } }

    .v2p-guide { padding-block: 4.5rem; background: #ffffff; border-top: 1px solid rgba(28,23,26,0.08); }
    .v2p-guide-head {
      margin-bottom: 2rem;
      span { font-size: 0.74rem; font-weight: 700; letter-spacing: 0.18em; color: #6d243d; }
      h2 { font-family: var(--font-display); font-size: clamp(2rem, 3.5vw, 3rem); margin: 0.35rem 0 0; em { color: #6d243d; font-style: italic; } }
    }
    .v2p-guide-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.4rem;
      article {
        padding: 1.8rem;
        border-radius: 18px;
        background: #faf8f5;
        border: 1px solid rgba(28,23,26,0.09);
        strong { display: block; font-size: 1.02rem; color: #4b182a; margin-bottom: 0.55rem; }
        p { margin: 0; font-size: 0.88rem; color: #645a60; }
      }
    }

    .v2p-modal-bg { position: fixed; inset: 0; z-index: 1050; background: rgba(21,18,21,0.75); backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; padding: 1.25rem; }
    .v2p-modal { position: relative; width: min(860px, 100%); background: #ffffff; border-radius: 22px; overflow: hidden; }
    .v2p-close { position: absolute; top: 1rem; right: 1rem; width: 38px; height: 38px; border-radius: 50%; border: 1px solid rgba(0,0,0,0.12); background: #ffffff; }
    .v2p-modal-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; img { width: 100%; height: 100%; object-fit: cover; object-position: top; } }
    .v2p-modal-copy { padding: 2rem; h2 { font-family: var(--font-display); font-size: 1.9rem; margin: 0.4rem 0 0.75rem; } p { color: #645a60; font-size: 0.92rem; } }
    .v2p-modal-specs { background: #faf8f5; border-radius: 12px; padding: 0.95rem; margin-bottom: 1.25rem; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.85rem; div { display: flex; justify-content: space-between; gap: 1rem; } }
    .v2p-modal-actions { display: flex; flex-wrap: wrap; gap: 0.65rem; a { padding: 0.72rem 1.35rem; font-size: 0.86rem; } }

    @media (max-width: 1120px) { .v2p-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 900px) {
      .v2p-mobile-bar { display: flex; }
      .v2p-layout, .v2p-guide-grid { grid-template-columns: 1fr; }
      .v2p-sidebar { position: static; max-height: none; overflow-y: visible; display: none; &.open { display: block; } }
    }
    @media (max-width: 580px) { .v2p-grid, .v2p-modal-grid { grid-template-columns: 1fr; } }
  `],
})
export class V2ProductsComponent implements OnInit {
  @ViewChild('catalogTop') catalogTop?: ElementRef<HTMLElement>;

  company = COMPANY_INFO;
  allProducts = PRODUCTS;
  categories = MAIN_CATEGORIES.filter((c) => c.id !== 'all') as { id: ProductCategoryId; label: string }[];
  subTypes = SUB_TYPES.filter((s) => s.id !== 'all') as { id: ProductSubType; label: string }[];
  fabrics = [
    { id: 'penye', label: 'Penye Pamuk', kw: ['penye', 'pamuk'] },
    { id: 'ribana', label: 'Ribana Örgü', kw: ['ribana'] },
    { id: 'likra', label: 'Likralı / Elastan', kw: ['likra', 'elastan'] },
    { id: 'termal', label: 'İnterlok & Termal', kw: ['interlok', 'termal', 'şardon'] },
    { id: 'kot', label: 'Kot Kumaş', kw: ['kot'] },
  ];
  colors = [
    { id: 'beyaz', label: 'Beyaz', hex: '#ffffff', m: ['#ffffff', '#f4f5f7', '#f5f7fa'] },
    { id: 'siyah', label: 'Siyah', hex: '#1c1c1c', m: ['#1c1c1c', '#2b2d30'] },
    { id: 'gri', label: 'Gri', hex: '#b9bdc2', m: ['#b9bdc2', '#5a5f66', '#8fa3b8'] },
    { id: 'ten', label: 'Ten', hex: '#f3dfc1', m: ['#f3dfc1', '#f5e2c4'] },
    { id: 'mavi', label: 'Mavi / Lacivert', hex: '#243b55', m: ['#1e2c52', '#5c7c99', '#243b55', '#4a6fa5', '#1e334a', '#3a5a80', '#dce6f7', '#e8eef5'] },
    { id: 'pembe', label: 'Pembe', hex: '#f6c6d4', m: ['#f6c6d4', '#e0569c'] },
  ];

  selCats = new Set<ProductCategoryId>();
  selSubs = new Set<ProductSubType>();
  selFabs = new Set<string>();
  selCols = new Set<string>();
  search = '';
  sortBy: 'default' | 'code-asc' | 'code-desc' = 'default';
  acc = { cat: true, sub: true, fab: false, col: false };
  mobileFilterOpen = false;
  activeProduct: ProductItem | null = null;

  constructor(
    private route: ActivatedRoute,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const cat = params.get('kategori') as ProductCategoryId | null;
      if (cat && this.categories.some((c) => c.id === cat)) {
        this.selCats.clear();
        this.selCats.add(cat);
        setTimeout(() => this.scrollToCatalog(), 80);
      }
    });
  }

  private scrollToCatalog(): void {
    if (!isPlatformBrowser(this.platformId) || !this.catalogTop) return;
    const rect = this.catalogTop.nativeElement.getBoundingClientRect();
    const targetTop = Math.max(0, rect.top + window.scrollY - 108);
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  }

  toggleCat(id: ProductCategoryId): void { this.selCats.has(id) ? this.selCats.delete(id) : this.selCats.add(id); this.scrollToCatalog(); }
  toggleSub(id: ProductSubType): void { this.selSubs.has(id) ? this.selSubs.delete(id) : this.selSubs.add(id); this.scrollToCatalog(); }
  toggleFab(id: string): void { this.selFabs.has(id) ? this.selFabs.delete(id) : this.selFabs.add(id); this.scrollToCatalog(); }
  toggleCol(id: string): void { this.selCols.has(id) ? this.selCols.delete(id) : this.selCols.add(id); this.scrollToCatalog(); }

  get activeCount(): number {
    return this.selCats.size + this.selSubs.size + this.selFabs.size + this.selCols.size + (this.search.trim() ? 1 : 0);
  }

  resetAll(): void {
    this.selCats.clear();
    this.selSubs.clear();
    this.selFabs.clear();
    this.selCols.clear();
    this.search = '';
    this.scrollToCatalog();
  }

  catCount(id: ProductCategoryId): number {
    return this.allProducts.filter((p) => p.category === id).length;
  }

  get filtered(): ProductItem[] {
    const q = this.search.trim().toLowerCase();
    const list = this.allProducts.filter((p) => {
      if (this.selCats.size && !this.selCats.has(p.category)) return false;
      if (this.selSubs.size && !this.selSubs.has(p.subType)) return false;
      if (this.selFabs.size) {
        const fl = p.fabric.toLowerCase();
        if (!Array.from(this.selFabs).some((fid) => this.fabrics.find((f) => f.id === fid)?.kw.some((k) => fl.includes(k)))) return false;
      }
      if (this.selCols.size) {
        if (!Array.from(this.selCols).some((cid) => this.colors.find((c) => c.id === cid)?.m.some((h) => p.colors.includes(h)))) return false;
      }
      if (q) {
        return p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q);
      }
      return true;
    });

    if (this.sortBy === 'code-asc') return [...list].sort((a, b) => a.code.localeCompare(b.code));
    if (this.sortBy === 'code-desc') return [...list].sort((a, b) => b.code.localeCompare(a.code));
    return list;
  }

  waLink(p: ProductItem): string {
    return buildWhatsAppLink(`Merhaba Pamukoğlu, Kod: ${p.code} (${p.name}) ürünü hakkında toptan fiyat ve bilgi alabilir miyim?`);
  }
}
