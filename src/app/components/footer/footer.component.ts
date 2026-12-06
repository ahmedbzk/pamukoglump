import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { COMPANY_INFO, buildWhatsAppLink } from '../../data/site-data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  company = COMPANY_INFO;
  currentYear = new Date().getFullYear();
  whatsappLink = buildWhatsAppLink(
    'Merhaba Pamukoğlu, web siteniz üzerinden ulaşıyorum. Ürünleriniz hakkında bilgi alabilir miyim?'
  );
}
