import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastComponent } from './toast.component';
import { ToastService, ToastMessage, ToastType } from '../../../core/services/toast.service';
import { signal, WritableSignal } from '@angular/core';
import { describe, it, expect, beforeEach } from 'vitest';

describe('ToastComponent', () => {
    let component: ToastComponent;
    let fixture: ComponentFixture<ToastComponent>;
    let toastServiceMock: { toast: WritableSignal<ToastMessage | null> };

    beforeEach(async () => {
        toastServiceMock = {
            toast: signal<ToastMessage | null>(null)
        };

        await TestBed.configureTestingModule({
            imports: [ToastComponent],
            providers: [
                { provide: ToastService, useValue: toastServiceMock }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(ToastComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should not render toast when signal is null', () => {
        const toastEl = fixture.nativeElement.querySelector('.toast');
        expect(toastEl).toBeNull();
    });

    it('should render toast when signal has value', () => {
        toastServiceMock.toast.set({ message: 'Hello', type: 'success' });
        fixture.detectChanges();

        const toastEl = fixture.nativeElement.querySelector('.toast');
        expect(toastEl).toBeTruthy();
        expect(toastEl.textContent).toContain('Hello');
        expect(toastEl.classList).toContain('success');
    });

    it('should render error toast correctly', () => {
        toastServiceMock.toast.set({ message: 'Error!', type: 'error' });
        fixture.detectChanges();

        const toastEl = fixture.nativeElement.querySelector('.toast');
        expect(toastEl.classList).toContain('error');
    });
});
