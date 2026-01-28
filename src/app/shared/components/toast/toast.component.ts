import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';

@Component({
    selector: 'app-toast',
    standalone: true,
    imports: [CommonModule],
    template: `
    @if (toastService.toast(); as toast) {
      <div class="toast" [class]="toast.type">
        {{ toast.message }}
      </div>
    }
  `,
    styleUrls: ['./toast.component.css']
})
export class ToastComponent {
    toastService = inject(ToastService);
}
