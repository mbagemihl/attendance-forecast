import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService, UserFormData } from '../../core/services/api.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
    selector: 'app-user-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './user-form.component.html',
    styleUrl: './user-form.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserFormComponent {
    private fb = inject(FormBuilder);
    private apiService = inject(ApiService);
    private toastService = inject(ToastService);

    readonly names = signal<string[]>(['Alice', 'Bob', 'Charlie', 'David', 'Eve']);
    readonly isSubmitting = signal<boolean>(false);

    form = this.fb.group({
        name: ['', Validators.required],
        days: this.fb.group({
            monday: [false],
            tuesday: [false],
            wednesday: [false],
            thursday: [false],
            friday: [false]
        })
    });

    onSubmit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        this.isSubmitting.set(true);
        const rawValue = this.form.getRawValue();

        // cast to UserFormData since we know the structure matches
        const formData: UserFormData = {
            name: rawValue.name!,
            days: {
                monday: rawValue.days?.monday ?? false,
                tuesday: rawValue.days?.tuesday ?? false,
                wednesday: rawValue.days?.wednesday ?? false,
                thursday: rawValue.days?.thursday ?? false,
                friday: rawValue.days?.friday ?? false,
            }
        };

        this.apiService.submit(formData).subscribe({
            next: () => {
                this.toastService.show(`Successfully submitted for ${formData.name}!`, 'success');
                this.isSubmitting.set(false);
                // Data persists, so we don't reset the form.
            },
            error: () => {
                this.toastService.show('Failed to submit, please try again.', 'error');
                this.isSubmitting.set(false);
            }
        });
    }
}
