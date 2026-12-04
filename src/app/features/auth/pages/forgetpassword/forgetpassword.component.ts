import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-forget',
  styleUrl: './forgetpassword.component.css',
  templateUrl: './forgetpassword.component.html',
})
export class ForgetpasswordComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  step = signal(1);
  errorMsg = signal('');

  email = new FormControl('', [
    Validators.required,
    Validators.email,
    Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
  ]);

  code = new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]);

  newPassword = new FormControl('', [
    Validators.required,
    Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/),
  ]);

  submitEmail(e: Event): void {
    e.preventDefault();
    this.errorMsg.set('');

    if (this.email.valid) {
      const data = { email: this.email.value };
      this.authService.forgotPasswords(data).subscribe({
        next: (res) => {
          console.log(res);
          this.step.set(2);
        },
        error: (err) => {
          this.errorMsg.set(err.error?.message || 'Something went wrong, try again.');
        },
      });
    } else {
      this.email.markAsTouched();
    }
  }

  resendCode(): void {
    this.errorMsg.set('');
    const data = { email: this.email.value };
    this.authService.forgotPasswords(data).subscribe({
      error: (err) => {
        this.errorMsg.set(err.error?.message || 'Something went wrong, try again.');
      },
    });
  }

  changeEmail(): void {
    this.errorMsg.set('');
    this.code.reset();
    this.step.set(1);
  }

  submitCode(e: Event): void {
    e.preventDefault();
    this.errorMsg.set('');

    if (this.code.valid) {
      const data = { resetCode: this.code.value };
      this.authService.verifyResetCode(data).subscribe({
        next: (res) => {
          console.log(res);
          this.step.set(3);
        },
        error: (err) => {
          this.errorMsg.set(err.error?.message || 'Invalid or expired code.');
        },
      });
    } else {
      this.code.markAsTouched();
    }
  }

  submitPassword(e: Event): void {
    e.preventDefault();
    this.errorMsg.set('');

    if (this.newPassword.valid) {
      const data = {
        email: this.email.value,
        newPassword: this.newPassword.value,
      };
      this.authService.resetPassword(data).subscribe({
        next: (res) => {
          console.log(res);
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.errorMsg.set(err.error?.message || 'Something went wrong, try again.');
        },
      });
    } else {
      this.newPassword.markAsTouched();
    }
  }
}