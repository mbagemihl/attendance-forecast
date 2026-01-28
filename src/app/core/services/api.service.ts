import { Injectable } from '@angular/core';
import { Observable, timer, map } from 'rxjs';

export interface UserFormData {
    name: string;
    days: {
        monday: boolean;
        tuesday: boolean;
        wednesday: boolean;
        thursday: boolean;
        friday: boolean;
    };
}

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    submit(data: UserFormData): Observable<void> {
        // Simulate 1.5s delay
        return timer(1500).pipe(map(() => void 0));
    }
}
