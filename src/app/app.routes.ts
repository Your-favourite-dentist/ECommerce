import { Routes } from '@angular/router';
import { loggedGuard } from './core/guard/logged-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () =>
      import('./features/home/pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'shop',
    loadComponent: () =>
      import('./features/shop/pages/shop/shop.component').then((m) => m.ShopComponent),
  },
  {
    path: 'shop/:id/:slug',
    loadComponent: () =>
      import('./features/shop/pages/shop-details/shop-details.component').then(
        (m) => m.ShopDetailsComponent,
      ),
  },
  {
    path: 'brands',
    loadComponent: () =>
      import('./features/brand/pages/brand/brand.component').then((m) => m.BrandComponent),
  },
  {
    path: 'brands/:id',
    loadComponent: () =>
      import('./features/brand/pages/brand-details/brand-details.component').then(
        (m) => m.BrandDetailsComponent,
      ),
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/pages/categories/categories.component').then(
        (m) => m.CategoriesComponent,
      ),
  },
  {
    path: 'categories/:id',
    loadComponent: () =>
      import('./features/categories/pages/categories-details/categories-details.component').then(
        (m) => m.CategoriesDetailsComponent,
      ),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/pages/register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'forget',
    loadComponent: () =>
      import('./features/auth/pages/forgetpassword/forgetpassword.component').then(
        (m) => m.ForgetpasswordComponent,
      ),
  },
  {
    path: 'cart',
    canActivate:[loggedGuard],
    loadComponent: () =>
      import('./features/cart/pages/cart/cart.component').then((m) => m.CartComponent),
  },
  {path:'checkout/:id', canActivate:[loggedGuard],  loadComponent:()=>import('./features/payment/pages/checkout/checkout.component').then((m)=>m.CheckoutComponent)},
  {
    path: 'wishlist',
        canActivate:[loggedGuard],

    loadComponent: () =>
      import('./features/wishlist/pages/wishlist/wishlist.component').then(
        (m) => m.WishlistComponent,
      ),
  },
  {
    path: 'orders',
        canActivate:[loggedGuard],

    loadComponent: () =>
      import('./features/payment/pages/orders/orders.component').then(
        (m) => m.OrdersComponent,
      ),
  },
  { path: '**', redirectTo: 'home', pathMatch: 'full' },
];