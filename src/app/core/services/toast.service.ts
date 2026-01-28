import { Injectable, signal, WritableSignal } from '@angular/core';

export type ToastType = 'success' | 'error';

export interface ToastMessage {
    message: string;
    type: ToastType;
}

@Injectable({
    providedIn: 'root'
})
export class ToastService {
    private _toast = signal<ToastMessage | null>(null);

    get toast(): WritableSignal<ToastMessage | null> {
        return this._toast;
    }

    show(message: string, type: ToastType = 'success'): void {
        this._toast.set({ message, type });
        // Auto-dismiss after 3 seconds
        setTimeout(() => {
            this._toast.set(null);
        }, 3000);
    }
}
