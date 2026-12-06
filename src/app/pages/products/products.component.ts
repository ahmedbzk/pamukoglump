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

interface FabricOption {
  id: string;
  label: string;
  keywords: string[];
}

interface ColorOption {
  id: string;
  label: string;
  hex: string;
  matchHexes: string[];
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit {
  @ViewChild('catalogTop') catalogTop?: ElementRef<HTMLElement>;

  company = COMPANY_INFO;
  allProducts = PRODUCTS;

  categories = MAIN_CATEGORIES.filter((c) => c.id !== 'all') as {
    id: ProductCategoryId;
    label: string;
  }[];
  subTypes = SUB_TYPES.filter((s) => s.id !== 'all') as {
    id: ProductSubType;
    label: string;
  }[];

  fabricOptions: FabricOption[] = [
    { id: 'penye', label: 'Penye Pamuk', keywords: ['penye', 'pamuk'] },
    { id: 'ribana', label: 'Ribana Örgü', keywords: ['ribana'] },
    { id: 'likrali', label: 'Likralı / Elastan', keywords: ['likra', 'elastan', 'stretch'] },
    { id: 'termal', label: 'İnterlok & Termal', keywords: ['interlok', 'termal', 'şardon'] },
    { id: 'kot', label: 'Kot Kumaş', keywords: ['kot'] },
  ];

  colorOptions: ColorOption[] = [
    { id: 'beyaz', label: 'Beyaz', hex: '#ffffff', matchHexes: ['#ffffff', '#f4f5f7', '#f5f7fa'] },
    { id: 'siyah', label: 'Siyah', hex: '#1c1c1c', matchHexes: ['#1c1c1c', '#2b2d30'] },
    { id: 'gri', label: 'Gri / Melanj', hex: '#b9bdc2', matchHexes: ['#b9bdc2', '#5a5f66', '#8fa3b8'] },
    { id: 'ten', label: 'Ten / Krem', hex: '#f3dfc1', matchHexes: ['#f3dfc1', '#f5e2c4'] },
    { id: 'mavi', label: 'Lacivert / Mavi', hex: '#243b55', matchHexes: ['#1e2c52', '#5c7c99', '#243b55', '#4a6fa5', '#1e334a', '#3a5a80', '#dce6f7', '#e8eef5'] },
    { id: 'pembe', label: 'Pembe', hex: '#f6c6d4', matchHexes: ['#f6c6d4', '#e0569c'] },
    { id: 'yesil', label: 'Haki Yeşil', hex: '#5b6355', matchHexes: ['#5b6355'] },
  ];

  // Multi-select filter sets
  selectedCategories = new Set<ProductCategoryId>();
  selectedSubTypes = new Set<ProductSubType>();
  selectedFabrics = new Set<string>();
  selectedColors = new Set<string>();
  searchQuery = '';

  // Collapsible accordion states
  openSections = {
    category: true,
    subType: true,
    fabric: false,
    color: false,
  };

  mobileFilterOpen = false;
  activeProduct: ProductItem | null = null;

  whatsappCustomLink = buildWhatsAppLink(
    'Merhaba Pamukoğlu, ürünleriniz hakkında toptan fiyat ve özel üretim bilgisi alabilir miyim?'
  );

  constructor(
    private route: ActivatedRoute,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const cat = params.get('kategori') as ProductCategoryId | null;
      if (cat && this.categories.some((c) => c.id === cat)) {
        this.selectedCategories.clear();
        this.selectedCategories.add(cat);
        setTimeout(() => this.scrollToCatalog(), 80);
      }
    });
  }

  private scrollToCatalog(): void {
    if (!isPlatformBrowser(this.platformId) || !this.catalogTop) return;
    const rect = this.catalogTop.nativeElement.getBoundingClientRect();
    const targetTop = Math.max(0, rect.top + window.scrollY - 115);
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  }

  toggleSection(key: keyof typeof this.openSections): void {
    this.openSections[key] = !this.openSections[key];
  }

  toggleCategory(id: ProductCategoryId): void {
    if (this.selectedCategories.has(id)) this.selectedCategories.delete(id);
    else this.selectedCategories.add(id);
    this.scrollToCatalog();
  }

  toggleSubType(id: ProductSubType): void {
    if (this.selectedSubTypes.has(id)) this.selectedSubTypes.delete(id);
    else this.selectedSubTypes.add(id);
    this.scrollToCatalog();
  }

  toggleFabric(id: string): void {
    if (this.selectedFabrics.has(id)) this.selectedFabrics.delete(id);
    else this.selectedFabrics.add(id);
    this.scrollToCatalog();
  }

  toggleColor(id: string): void {
    if (this.selectedColors.has(id)) this.selectedColors.delete(id);
    else this.selectedColors.add(id);
    this.scrollToCatalog();
  }

  get activeFilterCount(): number {
    return (
      this.selectedCategories.size +
      this.selectedSubTypes.size +
      this.selectedFabrics.size +
      this.selectedColors.size +
      (this.searchQuery.trim() ? 1 : 0)
    );
  }

  resetFilters(): void {
    this.selectedCategories.clear();
    this.selectedSubTypes.clear();
    this.selectedFabrics.clear();
    this.selectedColors.clear();
    this.searchQuery = '';
    this.scrollToCatalog();
  }

  getCategoryCount(id: ProductCategoryId): number {
    return this.allProducts.filter((p) => p.category === id).length;
  }

  getSubTypeCount(id: ProductSubType): number {
    return this.allProducts.filter((p) => p.subType === id).length;
  }

  get filteredProducts(): ProductItem[] {
    const q = this.searchQuery.trim().toLowerCase();
    return this.allProducts.filter((p) => {
      if (this.selectedCategories.size > 0 && !this.selectedCategories.has(p.category)) {
        return false;
      }
      if (this.selectedSubTypes.size > 0 && !this.selectedSubTypes.has(p.subType)) {
        return false;
      }
      if (this.selectedFabrics.size > 0) {
        const fabricLower = p.fabric.toLowerCase();
        const matchesFabric = Array.from(this.selectedFabrics).some((fid) => {
          const opt = this.fabricOptions.find((f) => f.id === fid);
          return opt ? opt.keywords.some((kw) => fabricLower.includes(kw)) : false;
        });
        if (!matchesFabric) return false;
      }
      if (this.selectedColors.size > 0) {
        const matchesColor = Array.from(this.selectedColors).some((cid) => {
          const opt = this.colorOptions.find((c) => c.id === cid);
          return opt ? p.colors.some((hex) => opt.matchHexes.includes(hex.toLowerCase())) : false;
        });
        if (!matchesColor) return false;
      }
      if (q) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.subTypeLabel.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.sizes.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }

  openProduct(product: ProductItem): void {
    this.activeProduct = product;
  }

  closeProduct(): void {
    this.activeProduct = null;
  }

  getProductWhatsApp(product: ProductItem): string {
    return buildWhatsAppLink(
      `Merhaba Pamukoğlu, Kod: ${product.code} (${product.name}) ürünü hakkında toptan fiyat ve stok/üretim bilgisi alabilir miyim?`
    );
  }
}
