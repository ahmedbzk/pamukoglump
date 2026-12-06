import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ProductsComponent } from './pages/products/products.component';
import { ContactComponent } from './pages/contact/contact.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

import { V2ShellComponent } from './v2/v2-shell.component';
import { V2HomeComponent } from './v2/pages/v2-home.component';
import { V2AboutComponent } from './v2/pages/v2-about.component';
import { V2ProductsComponent } from './v2/pages/v2-products.component';
import { V2ProductionComponent } from './v2/pages/v2-production.component';
import { V2ContactComponent } from './v2/pages/v2-contact.component';
import { V2NotFoundComponent } from './v2/pages/v2-not-found.component';

export const routes: Routes = [
  // 1. TASARIM (Dokunulmadı + 404 eklendi)
  {
    path: '',
    component: HomeComponent,
    title: 'Pamukoğlu Tekstil — İç Giyim & Kot Pantolon Özel Üretim',
  },
  {
    path: 'kurumsal',
    component: AboutComponent,
    title: 'Kurumsal — Pamukoğlu Tekstil',
  },
  {
    path: 'urunler',
    component: ProductsComponent,
    title: 'Ürünler — Pamukoğlu Tekstil',
  },
  {
    path: 'iletisim',
    component: ContactComponent,
    title: 'İletişim — Pamukoğlu Tekstil',
  },

  // 2. TASARIM (Çok Sayfalı Bordo & İnci Konsepti + 404)
  {
    path: 'v2',
    component: V2ShellComponent,
    children: [
      {
        path: '',
        component: V2HomeComponent,
        title: 'Pamukoğlu Tekstil — 2. Tasarım',
      },
      {
        path: 'kurumsal',
        component: V2AboutComponent,
        title: 'Kurumsal — Pamukoğlu Tekstil',
      },
      {
        path: 'urunler',
        component: V2ProductsComponent,
        title: 'Ürünler — Pamukoğlu Tekstil',
      },
      {
        path: 'uretim',
        component: V2ProductionComponent,
        title: 'Üretim & Kalite — Pamukoğlu Tekstil',
      },
      {
        path: 'iletisim',
        component: V2ContactComponent,
        title: 'İletişim — Pamukoğlu Tekstil',
      },
      {
        path: '**',
        component: V2NotFoundComponent,
        title: '404 Sayfa Bulunamadı — Pamukoğlu Tekstil',
      },
    ],
  },

  {
    path: '**',
    component: NotFoundComponent,
    title: '404 Sayfa Bulunamadı — Pamukoğlu Tekstil',
  },
];
