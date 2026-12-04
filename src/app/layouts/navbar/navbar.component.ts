import { Component, computed, inject } from '@angular/core';
import { FlowbiteService } from '../../core/flowbite.service';
import { initFlowbite } from 'flowbite';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../features/auth/services/auth.service';
import { CartService } from '../../features/cart/services/cart.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  constructor(private flowbiteService: FlowbiteService) {}
  private readonly AuthService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cartService = inject(CartService);
  isLogged = computed(() => this.AuthService.isLogged());
  count = computed(()=>this.cartService.cartCount())

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }

  signOut(): void {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    this.AuthService.isLogged.set(false);
    this.router.navigate(['/login']);
  }
}