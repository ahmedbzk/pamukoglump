import { Component, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { COMPANY_INFO, buildWhatsAppLink } from '../data/site-data';

@Component({
  selector: 'app-v2-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './v2-shell.component.html',
  styleUrl: './v2-shell.component.scss',
})
export class V2ShellComponent {
  company = COMPANY_INFO;
  currentYear = new Date().getFullYear();
  isScrolled = false;
  showScrollTop = false;
  mobileOpen = false;
  fabOpen = false;

  whatsappLink = buildWhatsAppLink(
    'Merhaba Pamukoğlu, ürünleriniz ve toptan/özel üretim hakkında bilgi almak istiyorum.'
  );

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  @HostListener('window:scroll')
  onScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled = window.scrollY > 24;
      this.showScrollTop = window.scrollY > 420;
    }
  }

  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  closeMobile(): void {
    this.mobileOpen = false;
  }
}
