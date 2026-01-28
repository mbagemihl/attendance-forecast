import { Component, signal } from '@angular/core';
import { ToastComponent } from './shared/components/toast/toast.component';
import { UserFormComponent } from './features/user-form/user-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ToastComponent, UserFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('antigravity');
}
