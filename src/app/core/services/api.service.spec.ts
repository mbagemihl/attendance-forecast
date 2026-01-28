import { TestBed } from '@angular/core/testing';
import { ApiService, UserFormData } from './api.service';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

describe('ApiService', () => {
    let service: ApiService;

    beforeEach(() => {
        vi.useFakeTimers();
        TestBed.configureTestingModule({});
        service = TestBed.inject(ApiService);
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('submit should return void after delay', () => {
        const data: UserFormData = {
            name: 'Test',
            days: {
                monday: true,
                tuesday: false,
                wednesday: false,
                thursday: false,
                friday: false
            }
        };

        let completed = false;
        service.submit(data).subscribe(() => {
            completed = true;
        });

        // Should not complete immediately (1500ms delay)
        expect(completed).toBe(false);

        // Fast forward 1500ms
        vi.advanceTimersByTime(1500);

        expect(completed).toBe(true);
    });
});
