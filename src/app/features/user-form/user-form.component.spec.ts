import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserFormComponent } from './user-form.component';
import { ApiService } from '../../core/services/api.service';
import { ToastService } from '../../core/services/toast.service';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError, Subject } from 'rxjs';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

describe('UserFormComponent', () => {
    let component: UserFormComponent;
    let fixture: ComponentFixture<UserFormComponent>;
    let apiServiceMock: { submit: ReturnType<typeof vi.fn> };
    let toastServiceMock: { show: ReturnType<typeof vi.fn> };

    beforeEach(async () => {
        // Enable fake timers
        vi.useFakeTimers();

        apiServiceMock = {
            submit: vi.fn()
        };
        toastServiceMock = {
            show: vi.fn()
        };

        await TestBed.configureTestingModule({
            imports: [UserFormComponent, ReactiveFormsModule],
            providers: [
                { provide: ApiService, useValue: apiServiceMock },
                { provide: ToastService, useValue: toastServiceMock }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(UserFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('form should be invalid initially', () => {
        expect(component.form.valid).toBe(false);
    });

    it('form should be valid when name is selected', () => {
        component.form.controls.name.setValue('Alice');
        expect(component.form.valid).toBe(true);
    });

    it('should not submit if form is invalid', () => {
        component.onSubmit();
        expect(apiServiceMock.submit).not.toHaveBeenCalled();
    });

    it('should submit valid form and show success toast', () => {
        component.form.controls.name.setValue('Bob');
        component.form.get('days.monday')?.setValue(true);

        // Use a Subject to delay emission
        const submitSubject = new Subject<void>();
        apiServiceMock.submit.mockReturnValue(submitSubject.asObservable());

        component.onSubmit();

        // Now it should be submitting
        expect(component.isSubmitting()).toBe(true);

        // Emit success
        submitSubject.next();
        submitSubject.complete();

        expect(apiServiceMock.submit).toHaveBeenCalledWith({
            name: 'Bob',
            days: expect.objectContaining({ monday: true, friday: false })
        });
        expect(toastServiceMock.show).toHaveBeenCalledWith(expect.stringMatching('Successfully submitted'), 'success');
        expect(component.isSubmitting()).toBe(false);
    });

    it('should handle submission error', () => {
        component.form.controls.name.setValue('Charlie');
        apiServiceMock.submit.mockReturnValue(throwError(() => new Error('Fail')));

        component.onSubmit();

        expect(toastServiceMock.show).toHaveBeenCalledWith(expect.stringMatching('Failed'), 'error');
        expect(component.isSubmitting()).toBe(false);
    });
});
