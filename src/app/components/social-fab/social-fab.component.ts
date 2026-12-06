import { Component, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { COMPANY_INFO, buildWhatsAppLink } from '../../data/site-data';

@Component({
  selector: 'app-social-fab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './social-fab.component.html',
  styleUrl: './social-fab.component.scss',
})
export class SocialFabComponent {
  company = COMPANY_INFO;
  isExpanded = false;
  showScrollTop = false;
  whatsappLink = buildWhatsAppLink(
    'Merhaba Pamukoğlu, ürünleriniz ve toptan/özel üretim hakkında bilgi almak istiyorum.'
  );

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  @HostListener('window:scroll')
  onScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.showScrollTop = window.scrollY > 420;
    }
  }

  toggleMenu(): void {
    this.isExpanded = !this.isExpanded;
  }

  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
