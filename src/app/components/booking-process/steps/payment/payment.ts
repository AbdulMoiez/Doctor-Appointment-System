import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { RadioButtonModule } from 'primeng/radiobutton';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, ButtonModule, RadioButtonModule, FormsModule],
  template: `
    <div class="step-container p-4">
      <h3 class="text-xl font-bold mb-4">Select Payment Method</h3>
      
      <div class="flex flex-column gap-3 mb-5">
        <div class="field-radiobutton p-3 border-1 border-gray-200 border-round-xl bg-white flex align-items-center cursor-pointer" 
             (click)="paymentMethod = 'card'">
          <p-radioButton name="payment" value="card" [(ngModel)]="paymentMethod" inputId="card"></p-radioButton>
          <label for="card" class="ml-3 flex align-items-center gap-2 cursor-pointer">
            <i class="pi pi-credit-card text-primary text-xl"></i>
            <span class="font-semibold text-700">Credit / Debit Card</span>
          </label>
        </div>

        <div class="field-radiobutton p-3 border-1 border-gray-200 border-round-xl bg-white flex align-items-center cursor-pointer" 
             (click)="paymentMethod = 'paypal'">
          <p-radioButton name="payment" value="paypal" [(ngModel)]="paymentMethod" inputId="paypal"></p-radioButton>
          <label for="paypal" class="ml-3 flex align-items-center gap-2 cursor-pointer">
            <i class="pi pi-paypal text-blue-500 text-xl"></i>
            <span class="font-semibold text-700">PayPal</span>
          </label>
        </div>

        <div class="field-radiobutton p-3 border-1 border-gray-200 border-round-xl bg-white flex align-items-center cursor-pointer" 
             (click)="paymentMethod = 'cash'">
          <p-radioButton name="payment" value="cash" [(ngModel)]="paymentMethod" inputId="cash"></p-radioButton>
          <label for="cash" class="ml-3 flex align-items-center gap-2 cursor-pointer">
            <i class="pi pi-money-bill text-green-500 text-xl"></i>
            <span class="font-semibold text-700">Pay at Clinic</span>
          </label>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="flex justify-content-between align-items-center mt-4">
        <button (click)="onBack.emit()" 
                class="back-btn flex align-items-center gap-2 px-4 py-2 border-round-3xl border-none text-white font-bold cursor-pointer">
          <i class="pi pi-chevron-left"></i> Back
        </button>
        
        <button (click)="onNext.emit()" 
                class="next-btn flex align-items-center gap-3 px-4 py-2 border-round-3xl border-none text-white font-bold cursor-pointer">
          Proceed to Confirm <i class="pi pi-chevron-right"></i>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .back-btn { background-color: #1e293b; }
    .next-btn { background-color: #38bdf8; }
    .back-btn:hover { background-color: #0f172a; }
    .next-btn:hover { background-color: #0ea5e9; }
  `]
})
export class Payment {
  @Output() onNext = new EventEmitter<void>();
  @Output() onBack = new EventEmitter<void>();
  paymentMethod: string = 'card';
}
