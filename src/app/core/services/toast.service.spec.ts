import { TestBed } from '@angular/core/testing';
import { ToastService } from './toast.service';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

describe('ToastService', () => {
    let service: ToastService;

    beforeEach(() => {
        vi.useFakeTimers();
        TestBed.configureTestingModule({});
        service = TestBed.inject(ToastService);
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
        expect(service.toast()).toBeNull();
    });

    it('show should update signal and auto-dismiss', () => {
        service.show('Test Message', 'success');

        const toast = service.toast();
        expect(toast).toBeTruthy();
        expect(toast?.message).toBe('Test Message');
        expect(toast?.type).toBe('success');

        // Wait 3s
        vi.advanceTimersByTime(3000);

        expect(service.toast()).toBeNull();
    });

    it('show should default to success type', () => {
        service.show('Default Type');
        expect(service.toast()?.type).toBe('success');
    });
});
