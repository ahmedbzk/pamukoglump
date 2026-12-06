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
import {
  COMPANY_INFO,
  PRODUCTS,
  PRODUCTION_STEPS,
  STATS,
} from '../../data/site-data';
import { RevealDirective } from '../../directives/reveal.directive';

interface HeroSlide {
  eyebrow: string;
  titleLine1: string;
  titleItalic: string;
  description: string;
  image: string;
  ctaLabel: string;
  ctaRoute: string;
  ctaQuery?: Record<string, string>;
  ctaFragment?: string;
}

interface FabricTab {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  specs: { label: string; value: string }[];
  bullets: string[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  @ViewChild('productTrack') productTrack?: ElementRef<HTMLDivElement>;

  company = COMPANY_INFO;
  stats = STATS;
  processSteps = PRODUCTION_STEPS;

  activeSlide = 0;
  private slideTimer: ReturnType<typeof setInterval> | null = null;

  slides: HeroSlide[] = [
    {
      eyebrow: 'İSTANBUL’DAN DÜNYAYA · 2011’DEN BUGÜNE',
      titleLine1: 'Doğal Pamuğun',
      titleItalic: 'En Saf Hali.',
      description:
        'Kadın, erkek ve çocuk iç giyiminde yüksek nefes alabilirlik, hassas dikiş işçiliği ve nesiller boyu süren konfor standardı.',
      image: 'assets/images/hero.png',
      ctaLabel: 'Koleksiyonu Keşfet',
      ctaRoute: '/urunler',
    },
    {
      eyebrow: 'KADIN · ERKEK · ÇOCUK İÇ GİYİM',
      titleLine1: 'Her Dokuda Zarafet,',
      titleItalic: 'Her Bedende Konfor.',
      description:
        'Penye, ribana, güpürlü ve termal serilerimizle dört mevsim yüksek talep gören toptan ve markaya özel iç giyim koleksiyonları.',
      image: 'assets/images/women.png',
      ctaLabel: 'İç Giyim Modelleri',
      ctaRoute: '/urunler',
      ctaQuery: { kategori: 'kadin-ic-giyim' },
    },
    {
      eyebrow: 'MODERN ÜRETİM TESİSİ',
      titleLine1: 'Aylık 500.000 Adet',
      titleItalic: 'Üretim Gücü.',
      description:
        'Sultangazi’deki entegre tesisimizde model geliştirmeden kalite kontrole kadar her adımı uluslararası standartlarda yönetiyoruz.',
      image: 'assets/images/factory.png',
      ctaLabel: 'Üretim Sürecimiz',
      ctaRoute: '/',
      ctaFragment: 'uretim',
    },
    {
      eyebrow: 'ÖZEL KALIP & YIKAMA TEKNOLOJİSİ',
      titleLine1: 'Karakterli Kalıplar,',
      titleItalic: 'Özgün Kot Koleksiyonu.',
      description:
        'Slim, regular ve wide-leg kesimlerde taş, enzim ve lazer yıkama alternatifleriyle markanıza özel kot pantolon üretimi.',
      image: 'assets/images/pantolondikim.png',
      ctaLabel: 'Kot Pantolon Grubu',
      ctaRoute: '/urunler',
      ctaQuery: { kategori: 'kot-pantolon' },
    },
  ];

  marqueeItems = [
    '15+ YILLIK TEKSTİL DENEYİMİ',
    '%100 DOĞAL PENYE PAMUK',
    'AYLIK 500.000+ ÜRETİM KAPASİTESİ',
    '30+ İŞ ORTAĞI MARKA',
    'KADIN · ERKEK · ÇOCUK İÇ GİYİM',
    'ÖZEL KALIP KOT PANTOLON',
    'SULTANGAZİ / İSTANBUL',
  ];

  bentoCategories = [
    {
      id: 'erkek-ic-giyim',
      title: 'Erkek İç Giyim',
      caption: 'Penye & Ribana Atlet, Fanila, Boxer, Termal',
      image: 'assets/images/products/code-001-penye-atlet.png',
      count: PRODUCTS.filter((p) => p.category === 'erkek-ic-giyim').length,
      featured: true,
    },
    {
      id: 'kadin-ic-giyim',
      title: 'Kadın İç Giyim',
      caption: 'Güpürlü Atlet, Kombinezon, Paçalı & Termal Tayt',
      image: 'assets/images/products/code-166-gupurlu-atlet-siyah.png',
      count: PRODUCTS.filter((p) => p.category === 'kadin-ic-giyim').length,
      featured: true,
    },
    {
      id: 'erkek-cocuk',
      title: 'Erkek Çocuk',
      caption: 'Hassas Cilt Dostu %100 Pamuk Seriler',
      image: 'assets/images/products/code-343-erkek-cocuk-boxer.png',
      count: PRODUCTS.filter((p) => p.category === 'erkek-cocuk').length,
      featured: false,
    },
    {
      id: 'kiz-cocuk',
      title: 'Kız Çocuk',
      caption: 'Güpürlü Atlet, Bebe Takım & Dizaltı Tayt',
      image: 'assets/images/products/code-323-kiz-cocuk-tayt.png',
      count: PRODUCTS.filter((p) => p.category === 'kiz-cocuk').length,
      featured: false,
    },
    {
      id: 'kot-pantolon',
      title: 'Kot Pantolon',
      caption: 'Özel Yıkama, Kalıp & Fason Üretim',
      image: 'assets/images/kotpantolon.png',
      count: PRODUCTS.filter((p) => p.category === 'kot-pantolon').length,
      featured: false,
    },
  ];

  activeFabricIndex = 0;
  fabricTabs: FabricTab[] = [
    {
      id: 'penye',
      title: '%100 Penye Pamuk',
      subtitle: 'Doğal & Nefes Alan',
      image: 'assets/images/cotton.png',
      description:
        'Uzun elyaflı taranmış pamuk ipliklerinden örülen penye kumaşlarımız, ciltte ipeksi bir yumuşaklık bırakır ve sık yıkamalarda tüylenmeye karşı yüksek direnç gösterir.',
      specs: [
        { label: 'İplik Türü', value: '30/1 – 40/1 Penye Pamuk' },
        { label: 'Hava Geçirgenliği', value: 'Yüksek · 4 Mevsim' },
        { label: 'Kullanım Alanı', value: 'Atlet, Fanila, Külot, Çocuk Serisi' },
      ],
      bullets: [
        'Ter emici ve cilt dostu doğal lif yapısı',
        'Çekme ve dönmeye karşı sanfor kontrollü örme',
        'Azo-free, insan sağlığına zararsız boyama süreci',
      ],
    },
    {
      id: 'ribana',
      title: 'Esnek Ribana & Likra',
      subtitle: 'Formunu Koruyan Yapı',
      image: 'assets/images/fabric.png',
      description:
        'Enine yüksek esneklik sunan ribana ve elastan katkılı kumaşlarımız, vücut hatlarına nazikçe uyum sağlar; gün boyu hareket özgürlüğü ve sıfır iz konforu sunar.',
      specs: [
        { label: 'Karışım', value: '%95 Pamuk %5 Elastan / %100 Ribana' },
        { label: 'Esneklik', value: 'Yüksek Toparlama Gücü' },
        { label: 'Kullanım Alanı', value: 'Boxer, Spor Atlet, Güpürlü Seriler' },
      ],
      bullets: [
        'Diz ve bel bölgesinde sarkma yapmayan esnek örgü',
        'Yumuşak dokulu, sıkmayan jakarlı bel lastikleri',
        'Güpür ve saten biye detaylarıyla uyumlu yüzey',
      ],
    },
    {
      id: 'termal',
      title: 'İnterlok & Termal',
      subtitle: 'Kışlık Isı Yalıtımı',
      image: 'assets/images/sewing.png',
      description:
        'Çift katlı interlok örgü ve şardonlu termal yüzey teknolojisi sayesinde soğuk havalarda vücut ısısını dengede tutarken nemi dışarı atar.',
      specs: [
        { label: 'Örgü Yapısı', value: 'Çift Plaka İnterlok / Şardonlu Termal' },
        { label: 'Sezon', value: 'Sonbahar – Kış Koleksiyonları' },
        { label: 'Kullanım Alanı', value: 'Kışlık Takım, Uzun Don, Termal Tayt' },
      ],
      bullets: [
        'Hafif yapısına rağmen üstün ısı muhafazası',
        'Terletmeden nefes alan dengeli termal doku',
        'Erkek, kadın ve çocuk kışlık serilerinde stoklu üretim',
      ],
    },
    {
      id: 'kot',
      title: 'Özel Yıkama Kot Kumaş',
      subtitle: 'Dayanıklı & Karakterli',
      image: 'assets/images/kotpantolon.png',
      description:
        '11–14 Oz ağırlığındaki seçkin kot kumaşlarımızı markanızın koleksiyon çizgisine uygun taş, enzim ve lazer yıkamalarla karakterli kalıplara dönüştürüyoruz.',
      specs: [
        { label: 'Ağırlık', value: '11 Oz – 14 Oz Kot Kumaş' },
        { label: 'Esneklik', value: 'Klasik %100 Pamuk & Esnek Seçenekler' },
        { label: 'Kullanım Alanı', value: 'Slim, Regular, Mom & Wide-Leg' },
      ],
      bullets: [
        'Özel düğme, perçin ve marka arka etiketi uygulaması',
        'Hassas ölçü toleransı ve yüksek dikiş mukavemeti',
        'İhracat standartlarında kalite kontrol ve paketleme',
      ],
    },
  ];

  // Horizontal product showcase slider items (12 curated catalog pieces)
  carouselProducts = [
    PRODUCTS.find((p) => p.code === '001')!,
    PRODUCTS.find((p) => p.code === '166')!,
    PRODUCTS.find((p) => p.code === '049')!,
    PRODUCTS.find((p) => p.code === '263')!,
    PRODUCTS.find((p) => p.code === '3018')!,
    PRODUCTS.find((p) => p.code === '166-S')!,
    PRODUCTS.find((p) => p.code === '343')!,
    PRODUCTS.find((p) => p.code === '323')!,
    PRODUCTS.find((p) => p.code === '2020')!,
    PRODUCTS.find((p) => p.code === '142')!,
    PRODUCTS.find((p) => p.code === '2009-2')!,
    PRODUCTS.find((p) => p.code === 'KOT-01')!,
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.startSlider();
    }
  }

  ngOnDestroy(): void {
    this.stopSlider();
  }

  private startSlider(): void {
    this.stopSlider();
    this.slideTimer = setInterval(() => {
      this.nextSlide();
    }, 6200);
  }

  private stopSlider(): void {
    if (this.slideTimer) {
      clearInterval(this.slideTimer);
      this.slideTimer = null;
    }
  }

  goToSlide(index: number): void {
    this.activeSlide = index;
    if (isPlatformBrowser(this.platformId)) {
      this.startSlider();
    }
  }

  nextSlide(): void {
    this.activeSlide = (this.activeSlide + 1) % this.slides.length;
  }

  prevSlide(): void {
    this.activeSlide = (this.activeSlide - 1 + this.slides.length) % this.slides.length;
    if (isPlatformBrowser(this.platformId)) {
      this.startSlider();
    }
  }

  scrollCarousel(direction: 'left' | 'right'): void {
    if (!this.productTrack) return;
    const el = this.productTrack.nativeElement;
    const amount = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: direction === 'right' ? amount : -amount, behavior: 'smooth' });
  }
}
